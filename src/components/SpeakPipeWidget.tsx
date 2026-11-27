import Script from "next/script";

const recorderUrl =
  "https://www.speakpipe.com/widget/inline/5vgg08j8xkdpkvgvbhaoaidorcdmkyws";
const voicemailUrl = "https://www.speakpipe.com/GemPursuit";

export function SpeakPipeWidget() {
  return (
    <section aria-labelledby="voice-note-heading">
      <h2 id="voice-note-heading" className="font-display text-3xl text-gold">
        Leave a voice note
      </h2>
      <p className="mt-3 text-cream/80">
        Got a jewellery question for the show? Record a brief voice note below.
        Your question may be read out and answered on Gem Pursuit.
      </p>

      <iframe
        src={recorderUrl}
        title="Send a voice message to Gem Pursuit with SpeakPipe"
        allow="microphone"
        width="100%"
        height="200"
        className="mt-6 w-full border-0"
      />
      <Script
        src="https://www.speakpipe.com/widget/loader.js"
        strategy="afterInteractive"
      />

      <p className="mt-3 text-sm text-cream/60">
        You can also{" "}
        <a
          href={voicemailUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold underline underline-offset-4 hover:text-gold-soft"
        >
          open the voice recorder on SpeakPipe
        </a>
        .
      </p>
    </section>
  );
}
