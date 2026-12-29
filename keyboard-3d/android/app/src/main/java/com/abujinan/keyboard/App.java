package com.abujinan.keyboard;

import android.app.Application;
import android.util.Log;

import com.google.android.gms.games.PlayGamesSdk;

/** يهيّئ خدمات ألعاب Google Play مرة واحدة عند الإقلاع. */
public class App extends Application {
    @Override
    public void onCreate() {
        super.onCreate();
        try { PlayGamesSdk.initialize(this); } catch (RuntimeException e) { Log.w("PGS", "init", e); }
    }
}
