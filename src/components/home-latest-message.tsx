import { facebookMessagesConfig as config } from "../tools/facebook-messages/config";
import { feedAddress, getFacebookMessages, playerSrc } from "../tools/facebook-messages/lib";
import { LiveWatcher } from "../tools/facebook-messages/live-watcher";
import { MessageGrid } from "../tools/facebook-messages/message-grid";
import "../tools/facebook-messages/styles.css";

/* The live stream while the church is on, otherwise the most recent service. */
export default async function HomeLatestMessage() {
  const { status, live, messages } = await getFacebookMessages();

  return (
    <div className="ct-fbm">
      {status === "ok" ? <LiveWatcher feed={feedAddress()} liveId={live?.id ?? null} /> : null}

      {live ? (
        <div className="ct-fbm-player">
          <iframe
            src={playerSrc(live.url)}
            title={live.title}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : messages.length > 0 ? (
        <MessageGrid messages={messages.slice(0, 1)} />
      ) : (
        <>
          <div className="ct-fbm-player">
            <iframe
              src={playerSrc("https://www.facebook.com/share/v/1E9k8ZeowT/").replace("autoplay=true", "autoplay=false")}
              title="Independent Baptist Church service video"
              allow="encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <p className="mt-2 px-1 text-sm">
            <a href="https://www.facebook.com/share/v/1E9k8ZeowT/" target="_blank" rel="noreferrer" className="underline">
              Watch this video on Facebook
            </a>
          </p>
        </>
      )}
    </div>
  );
}
