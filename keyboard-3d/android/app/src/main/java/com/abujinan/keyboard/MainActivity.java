package com.abujinan.keyboard;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Locale;

/** تحدي الكيبورد: يعرض اللعبة من ملفات التطبيق، ويضبط الشاشة فوق كيبورد الهاتف، ويربط البلوتوث. */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/index.html";
    private FrameLayout root;
    private WebView web;
    private BtBridge bt;
    private PgsBridge pgs;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(7, 18, 42));
        setContentView(root);
        // أندرويد 15 فأحدث يرسم خلف أشرطة النظام: نحسب الحواف والكيبورد بأنفسنا
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
                @Override public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                    Insets b = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                    Insets k = in.getInsets(WindowInsets.Type.ime());
                    v.setPadding(b.left, b.top, b.right, Math.max(b.bottom, k.bottom));
                    return WindowInsets.CONSUMED;
                }
            });
        }
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::askBack);
        }
        createWeb();
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private void createWeb() {
        // فحص الصفحة عن بعد متاح في نسخ التصحيح فقط
        if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setBackgroundColor(Color.rgb(7, 18, 42));
        web.setWebViewClient(new Client());
        bt = new BtBridge(this, web);
        web.addJavascriptInterface(bt, "AndroidBT");
        pgs = new PgsBridge(this, web);
        web.addJavascriptInterface(pgs, "AndroidPGS");
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.loadUrl(START);
        web.requestFocus();
    }

    private class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return empty();
            String p = u.getPath();
            if (p == null || p.equals("/")) p = "/index.html";
            try {
                String m = mime(p);
                boolean text = m.startsWith("text/") || m.endsWith("json") || m.endsWith("javascript");
                return new WebResourceResponse(m, text ? "utf-8" : null, getAssets().open(p.substring(1)));
            } catch (IOException e) {
                return empty();
            }
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (HOST.equals(u.getHost())) return false;
            // روابط صفحة «عن المطور»: تفتح في المتصفح أو البريد عند ضغط المستخدم فقط
            if (r.hasGesture() && ("https".equals(u.getScheme()) || "mailto".equals(u.getScheme()))) {
                try { startActivity(new Intent("mailto".equals(u.getScheme()) ? Intent.ACTION_SENDTO : Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException ignored) { }
            }
            return true;
        }

        // إذا أغلق النظام محرك العرض (ذاكرة منخفضة) نعيد إنشاءه بدل انهيار التطبيق
        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            if (bt != null) bt.shutdown();
            root.removeView(v);
            v.destroy();
            web = null;
            if (!isFinishing()) { createWeb(); pgs.refresh(); }
            return true;
        }
    }

    private static WebResourceResponse empty() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
    }

    private static String mime(String p) {
        String l = p.toLowerCase(Locale.ROOT);
        if (l.endsWith(".html")) return "text/html";
        if (l.endsWith(".js")) return "text/javascript";
        if (l.endsWith(".css")) return "text/css";
        if (l.endsWith(".webmanifest")) return "application/json";
        if (l.endsWith(".webp")) return "image/webp";
        if (l.endsWith(".png")) return "image/png";
        if (l.endsWith(".woff2")) return "font/woff2";
        return "text/plain";
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        super.onRequestPermissionsResult(code, perms, results);
        if (code == BtBridge.REQ_PERMS && bt != null) bt.onPermissionsResult(results);
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code == BtBridge.REQ_ENABLE && bt != null) bt.onEnableResult(result == RESULT_OK);
    }

    private void askBack() {
        if (web == null) { finish(); return; }
        web.evaluateJavascript("window.__androidBack?window.__androidBack():/(about|privacy)\\.html$/.test(location.pathname)?'page':'exit'", v -> {
            if (v != null && v.contains("page")) { if (web != null) { if (web.canGoBack()) web.goBack(); else web.loadUrl(START); } } else if (v == null || v.contains("exit")) moveTaskToBack(true);
        });
    }

    @Override @SuppressWarnings("deprecation") @SuppressLint("GestureBackNavigation")
    public void onBackPressed() { askBack(); }

    @Override protected void onPause() {
        if (web != null) { web.evaluateJavascript("window.__androidPause&&window.__androidPause(true)", null); web.onPause(); }
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (web != null) { web.onResume(); web.evaluateJavascript("window.__androidPause&&window.__androidPause(false)", null); }
        if (pgs != null) pgs.refresh();
    }

    @Override protected void onDestroy() {
        if (bt != null) bt.shutdown();
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }
}
