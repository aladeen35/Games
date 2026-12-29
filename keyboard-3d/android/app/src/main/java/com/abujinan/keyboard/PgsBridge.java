package com.abujinan.keyboard;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import com.google.android.gms.games.GamesSignInClient;
import com.google.android.gms.games.PlayGames;
import com.google.android.gms.tasks.Task;

/**
 * جسر خدمات ألعاب Google Play (window.AndroidPGS). تسجيل الدخول اختياري وتلقائي في v2:
 * من دون لاعب مسجّل، أو من دون خدمات Google، تُتجاهل الاستدعاءات بصمت واللعبة تعمل كاملة.
 * الأحداث ترسل للويب عبر window.__pgsEvent(type).
 */
public class PgsBridge {
    static final int REQ_UI = 51;
    private static final String LEADERBOARD = "CgkIhufV0sAEEAIQAA";
    private final Activity activity;
    private final WebView web;
    private volatile boolean authed;

    PgsBridge(Activity activity, WebView web) { this.activity = activity; this.web = web; }

    /** يقرأ حالة الدخول التلقائي. يُستدعى عند كل عودة إلى التطبيق. */
    void refresh() {
        run(() -> client().isAuthenticated().addOnCompleteListener(activity, t -> setAuthed(t.isSuccessful() && t.getResult().isAuthenticated())));
    }

    @JavascriptInterface public boolean isAuthenticated() { return authed; }

    @JavascriptInterface public void signIn() { run(() -> signInThen(null)); }

    @JavascriptInterface public void submitScore(long score) {
        run(() -> { if (authed) PlayGames.getLeaderboardsClient(activity).submitScore(LEADERBOARD, score); });
    }

    @JavascriptInterface public void unlock(String id) {
        run(() -> { if (authed && id != null) PlayGames.getAchievementsClient(activity).unlock(id); });
    }

    @JavascriptInterface public void showLeaderboard() {
        run(() -> withPlayer(() -> open(PlayGames.getLeaderboardsClient(activity).getLeaderboardIntent(LEADERBOARD))));
    }

    @JavascriptInterface public void showAchievements() {
        run(() -> withPlayer(() -> open(PlayGames.getAchievementsClient(activity).getAchievementsIntent())));
    }

    private GamesSignInClient client() { return PlayGames.getGamesSignInClient(activity); }

    private void withPlayer(Runnable next) { if (authed) next.run(); else signInThen(next); }

    private void signInThen(Runnable next) {
        client().signIn().addOnCompleteListener(activity, t -> {
            setAuthed(t.isSuccessful() && t.getResult().isAuthenticated());
            if (!authed) event("declined"); else if (next != null) run(next);
        });
    }

    private void open(Task<Intent> task) {
        task.addOnSuccessListener(activity, i -> {
            try { activity.startActivityForResult(i, REQ_UI); } catch (ActivityNotFoundException e) { Log.w("PGS", "ui", e); }
        }).addOnFailureListener(activity, e -> Log.w("PGS", "ui", e));
    }

    private void setAuthed(boolean now) {
        boolean was = authed;
        authed = now;
        if (now && !was) event("auth");
    }

    private void event(String type) { web.evaluateJavascript("window.__pgsEvent&&window.__pgsEvent('" + type + "')", null); }

    /** كل العمل على خيط الواجهة، وأي عطل في خدمات Google لا يوقف اللعبة. */
    private void run(Runnable r) {
        activity.runOnUiThread(() -> {
            if (activity.isFinishing() || activity.isDestroyed()) return;
            try { r.run(); } catch (RuntimeException e) { Log.w("PGS", "call", e); }
        });
    }
}
