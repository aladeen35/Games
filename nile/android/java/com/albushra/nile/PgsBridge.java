package com.albushra.nile;

import android.app.Activity;
import android.webkit.JavascriptInterface;

import com.google.android.gms.games.PlayGames;
import com.google.android.gms.games.PlayGamesSdk;

/**
 * window.AndroidPGS: Google Play Games Services v2 for the web game.
 *
 * The game is played by children too (mixed audience), so Play Games is an optional extra:
 * nothing here runs until the web side calls enable(), which it does only after a neutral
 * age screen answered 13 or older (see js/pgs.js). Before that no SDK call is made at all.
 * Every call is silently ignored when the player is not signed in; no error is ever shown.
 * All Play Games calls run on the UI thread.
 */
public final class PgsBridge {
    private static final int RC_UI = 9101;
    private static boolean initialized;

    private final Activity act;
    private volatile boolean authed;

    PgsBridge(Activity act) { this.act = act; }

    /** Initialises the SDK once (automatic sign-in happens here) and reads the sign-in state. */
    @JavascriptInterface
    public void enable() {
        act.runOnUiThread(() -> {
            if (!initialized) {
                try { PlayGamesSdk.initialize(act.getApplicationContext()); initialized = true; }
                catch (Throwable t) { return; }
            }
            refresh(null);
        });
    }

    @JavascriptInterface
    public boolean isAuthenticated() { return authed; }

    /** Explicit sign-in, only from the player's own tap on the leaderboard / achievements buttons. */
    @JavascriptInterface
    public void signIn() { act.runOnUiThread(() -> doSignIn(null)); }

    @JavascriptInterface
    public void submitScore(final String leaderboardId, final long score) {
        if (!authed) return;
        act.runOnUiThread(() -> {
            try { PlayGames.getLeaderboardsClient(act).submitScore(leaderboardId, score); } catch (Throwable ignored) { }
        });
    }

    @JavascriptInterface
    public void unlock(final String id) {
        if (!authed) return;
        act.runOnUiThread(() -> {
            try { PlayGames.getAchievementsClient(act).unlock(id); } catch (Throwable ignored) { }
        });
    }

    @JavascriptInterface
    public void showLeaderboard(final String leaderboardId) {
        act.runOnUiThread(() -> withSignIn(() -> PlayGames.getLeaderboardsClient(act).getLeaderboardIntent(leaderboardId)
            .addOnSuccessListener(i -> { try { act.startActivityForResult(i, RC_UI); } catch (Throwable ignored) { } })));
    }

    @JavascriptInterface
    public void showAchievements() {
        act.runOnUiThread(() -> withSignIn(() -> PlayGames.getAchievementsClient(act).getAchievementsIntent()
            .addOnSuccessListener(i -> { try { act.startActivityForResult(i, RC_UI); } catch (Throwable ignored) { } })));
    }

    /* ---------------------------------------------------------------- internals */
    private void refresh(Runnable then) {
        if (!initialized) return;
        try {
            PlayGames.getGamesSignInClient(act).isAuthenticated().addOnCompleteListener(task -> {
                authed = task.isSuccessful() && task.getResult() != null && task.getResult().isAuthenticated();
                if (then != null && authed) then.run();
            });
        } catch (Throwable ignored) { }
    }

    private void doSignIn(Runnable then) {
        if (!initialized) {
            try { PlayGamesSdk.initialize(act.getApplicationContext()); initialized = true; } catch (Throwable t) { return; }
        }
        try {
            PlayGames.getGamesSignInClient(act).signIn().addOnCompleteListener(task -> {
                authed = task.isSuccessful() && task.getResult() != null && task.getResult().isAuthenticated();
                if (then != null && authed) then.run();
            });
        } catch (Throwable ignored) { }
    }

    /** Runs the action now if signed in, otherwise signs in first and runs it on success. */
    private void withSignIn(final Runnable action) {
        if (authed) { try { action.run(); } catch (Throwable ignored) { } return; }
        doSignIn(() -> { try { action.run(); } catch (Throwable ignored) { } });
    }
}
