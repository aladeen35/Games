package sd.abujanan.games;

import android.app.Activity;
import android.content.Intent;
import android.util.Log;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.games.PlayGames;
import com.google.android.gms.games.PlayGamesSdk;
import com.google.android.gms.tasks.Task;

/**
 * Google Play Games Services v2 for the web game: sign-in state, leaderboard and achievements.
 * Every method resolves (never rejects) so a Play Games problem can never break a game.
 */
@CapacitorPlugin(name = "PlayGames")
public class PlayGamesPlugin extends Plugin {
    private static final String TAG = "AbuJananPGS";
    private static final int RC_UI = 9004;

    @Override
    public void load() {
        try {
            PlayGamesSdk.initialize(getContext());   // v2 signs the player in automatically if they agreed before
        } catch (Throwable t) {
            Log.e(TAG, "init failed", t);
        }
    }

    private static void ok(PluginCall call, boolean value) {
        JSObject r = new JSObject();
        r.put("value", value);
        call.resolve(r);
    }

    @PluginMethod
    public void isAuthenticated(PluginCall call) {
        Activity a = getActivity();
        if (a == null) { ok(call, false); return; }
        try {
            PlayGames.getGamesSignInClient(a).isAuthenticated().addOnCompleteListener(t ->
                    ok(call, t.isSuccessful() && t.getResult() != null && t.getResult().isAuthenticated()));
        } catch (Throwable t) { Log.e(TAG, "isAuthenticated", t); ok(call, false); }
    }

    @PluginMethod
    public void signIn(PluginCall call) {
        Activity a = getActivity();
        if (a == null) { ok(call, false); return; }
        try {
            PlayGames.getGamesSignInClient(a).signIn().addOnCompleteListener(t ->
                    ok(call, t.isSuccessful() && t.getResult() != null && t.getResult().isAuthenticated()));
        } catch (Throwable t) { Log.e(TAG, "signIn", t); ok(call, false); }
    }

    @PluginMethod
    public void submitScore(PluginCall call) {
        String id = call.getString("id");
        long score = call.getData().optLong("score", -1);
        Activity a = getActivity();
        if (a == null || id == null || score < 0) { ok(call, false); return; }
        try {
            PlayGames.getLeaderboardsClient(a).submitScore(id, score);
            ok(call, true);
        } catch (Throwable t) { Log.e(TAG, "submitScore", t); ok(call, false); }
    }

    @PluginMethod
    public void unlock(PluginCall call) {
        String id = call.getString("id");
        Activity a = getActivity();
        if (a == null || id == null) { ok(call, false); return; }
        try {
            PlayGames.getAchievementsClient(a).unlock(id);
            ok(call, true);
        } catch (Throwable t) { Log.e(TAG, "unlock", t); ok(call, false); }
    }

    @PluginMethod
    public void showLeaderboard(PluginCall call) {
        String id = call.getString("id");
        Activity a = getActivity();
        if (a == null || id == null) { ok(call, false); return; }
        try { launch(call, a, PlayGames.getLeaderboardsClient(a).getLeaderboardIntent(id)); }
        catch (Throwable t) { Log.e(TAG, "showLeaderboard", t); ok(call, false); }
    }

    @PluginMethod
    public void showAchievements(PluginCall call) {
        Activity a = getActivity();
        if (a == null) { ok(call, false); return; }
        try { launch(call, a, PlayGames.getAchievementsClient(a).getAchievementsIntent()); }
        catch (Throwable t) { Log.e(TAG, "showAchievements", t); ok(call, false); }
    }

    private static void launch(PluginCall call, Activity a, Task<Intent> task) {
        task.addOnCompleteListener(t -> {
            if (t.isSuccessful() && t.getResult() != null) {
                try { a.startActivityForResult(t.getResult(), RC_UI); ok(call, true); return; }
                catch (Throwable e) { Log.e(TAG, "launch", e); }
            }
            ok(call, false);
        });
    }
}
