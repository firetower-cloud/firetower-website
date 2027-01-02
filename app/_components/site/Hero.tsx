/* Approved website design, implemented as React components. */
import {
  translator,
  localizedHref,
  type LocalizedProps,
} from "../../_lib/i18n";
import Link from "next/link";
import { CloudButton } from "./CloudButton";
import { ProductImage } from "./ProductImage";
export function Hero({ locale = "en" }: LocalizedProps) {
  const t = translator(locale);
  return (
    <section className="hero shell" id="home">
      <div className="hero-intro">
        <svg className="hero-emblem" viewBox="0 0 64 80" aria-hidden="true">
          <use href="#tower" />
        </svg>
        {/* The heading is still the application's `SIGN_HEADING`, from
            `desktop/src/ui/onboarding/onboarding-copy.ts`, with this site's
            full stop on it.

            **The line under it is no longer `SIGN_SUB`.** It was, word for
            word, and the owner has since replaced "in cloud sandboxes or on
            your own infrastructure" with "in the most affordable cloud
            sandboxes or on your own machines". The two surfaces now say
            different things, which is a product decision rather than a
            drift — but `signin-copy-port.test.ts` pins the application's
            copy, so nothing over there moves on its own and anybody
            reconciling the two should start here. */}
        <h1>{t("Your coding agents, always on.")}</h1>
        <p className="hero-support">
          {t(
            "Run Claude Code, Codex, and other coding agents with as many subscriptions as you like, in the most affordable cloud sandboxes or on your own machines.",
          )}
        </p>
        {/* The two buttons are the positioning: Firetower runs the machines,
            or you do. Keep them adjacent. */}
        <div className="hero-actions">
          <CloudButton locale={locale} />
          <Link
            className="button outline features-link"
            href={localizedHref("/docs/install-firetower", locale)}
          >
            {t("Self-host in 5 min")}
          </Link>
        </div>
      </div>
      <div className="product-stage">
        <div className="product-window">
          <ProductImage
            name="launch"
            mobileName="launch-mobile"
            alt={t(
              "Firetower workspace with an agent team, its plan and generated artifacts",
            )}
            priority
          />
        </div>
      </div>
      <div className="agents-strip">
        <p>{t("Work with the agents you choose.")}</p>
        <div className="engines">
          <span className="engine">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"></path>
            </svg>
            Claude Code
          </span>
          <span className="engine">
            <svg
              width="24"
              height="24"
              viewBox="0 0 2406 2406"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M1107.3 299.1c-198 0-373.9 127.3-435.2 315.3L650 743.5v427.9c0 21.4 11 40.4 29.4 51.4l344.5 198.515V833.3h.1v-27.9L1372.7 604c33.715-19.52 70.44-32.857 108.47-39.828L1447.6 450.3C1361 353.5 1237.1 298.5 1107.3 299.1zm0 117.5-.6.6c79.699 0 156.3 27.5 217.6 78.4-2.5 1.2-7.4 4.3-11 6.1L952.8 709.3c-18.4 10.4-29.4 30-29.4 51.4V1248l-155.1-89.4V755.8c-.1-187.099 151.601-338.9 339-339.2z"
                transform="rotate(0 1203 1203)"
              ></path>
              <path
                d="M1107.3 299.1c-198 0-373.9 127.3-435.2 315.3L650 743.5v427.9c0 21.4 11 40.4 29.4 51.4l344.5 198.515V833.3h.1v-27.9L1372.7 604c33.715-19.52 70.44-32.857 108.47-39.828L1447.6 450.3C1361 353.5 1237.1 298.5 1107.3 299.1zm0 117.5-.6.6c79.699 0 156.3 27.5 217.6 78.4-2.5 1.2-7.4 4.3-11 6.1L952.8 709.3c-18.4 10.4-29.4 30-29.4 51.4V1248l-155.1-89.4V755.8c-.1-187.099 151.601-338.9 339-339.2z"
                transform="rotate(60 1203 1203)"
              ></path>
              <path
                d="M1107.3 299.1c-198 0-373.9 127.3-435.2 315.3L650 743.5v427.9c0 21.4 11 40.4 29.4 51.4l344.5 198.515V833.3h.1v-27.9L1372.7 604c33.715-19.52 70.44-32.857 108.47-39.828L1447.6 450.3C1361 353.5 1237.1 298.5 1107.3 299.1zm0 117.5-.6.6c79.699 0 156.3 27.5 217.6 78.4-2.5 1.2-7.4 4.3-11 6.1L952.8 709.3c-18.4 10.4-29.4 30-29.4 51.4V1248l-155.1-89.4V755.8c-.1-187.099 151.601-338.9 339-339.2z"
                transform="rotate(120 1203 1203)"
              ></path>
              <path
                d="M1107.3 299.1c-198 0-373.9 127.3-435.2 315.3L650 743.5v427.9c0 21.4 11 40.4 29.4 51.4l344.5 198.515V833.3h.1v-27.9L1372.7 604c33.715-19.52 70.44-32.857 108.47-39.828L1447.6 450.3C1361 353.5 1237.1 298.5 1107.3 299.1zm0 117.5-.6.6c79.699 0 156.3 27.5 217.6 78.4-2.5 1.2-7.4 4.3-11 6.1L952.8 709.3c-18.4 10.4-29.4 30-29.4 51.4V1248l-155.1-89.4V755.8c-.1-187.099 151.601-338.9 339-339.2z"
                transform="rotate(180 1203 1203)"
              ></path>
              <path
                d="M1107.3 299.1c-198 0-373.9 127.3-435.2 315.3L650 743.5v427.9c0 21.4 11 40.4 29.4 51.4l344.5 198.515V833.3h.1v-27.9L1372.7 604c33.715-19.52 70.44-32.857 108.47-39.828L1447.6 450.3C1361 353.5 1237.1 298.5 1107.3 299.1zm0 117.5-.6.6c79.699 0 156.3 27.5 217.6 78.4-2.5 1.2-7.4 4.3-11 6.1L952.8 709.3c-18.4 10.4-29.4 30-29.4 51.4V1248l-155.1-89.4V755.8c-.1-187.099 151.601-338.9 339-339.2z"
                transform="rotate(240 1203 1203)"
              ></path>
              <path
                d="M1107.3 299.1c-198 0-373.9 127.3-435.2 315.3L650 743.5v427.9c0 21.4 11 40.4 29.4 51.4l344.5 198.515V833.3h.1v-27.9L1372.7 604c33.715-19.52 70.44-32.857 108.47-39.828L1447.6 450.3C1361 353.5 1237.1 298.5 1107.3 299.1zm0 117.5-.6.6c79.699 0 156.3 27.5 217.6 78.4-2.5 1.2-7.4 4.3-11 6.1L952.8 709.3c-18.4 10.4-29.4 30-29.4 51.4V1248l-155.1-89.4V755.8c-.1-187.099 151.601-338.9 339-339.2z"
                transform="rotate(300 1203 1203)"
              ></path>
            </svg>
            Codex
          </span>
          <span className="engine">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 3v18m14-18-9 9 9 9"></path>
            </svg>
            Kimi
          </span>
          <span className="engine">
            <svg
              viewBox="0 0 466.73 532.09"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z"></path>
            </svg>
            Cursor Agent
          </span>
          <span className="engine">
            <svg
              aria-hidden="true"
              viewBox="0 0 21 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M6 0H3V3H6V0Z" fill="#FFAF01"></path>
              <path d="M6 9H3V12H6V9Z" fill="#E61300"></path>
              <path d="M9 12H0V15H9V12Z" fill="#C4001D"></path>
              <path d="M9 3H3V6H9V3Z" fill="#FF8204"></path>
              <path d="M12 9H9V12H12V9Z" fill="#E61300"></path>
              <path d="M18 6H3V9H18V6Z" fill="#FA500F"></path>
              <path d="M18 3H12V6H18V3Z" fill="#FF8204"></path>
              <path d="M18 0H15V3H18V0Z" fill="#FFAF01"></path>
              <path d="M18 9H15V12H18V9Z" fill="#E61300"></path>
              <path d="M21 12H12V15H21V12Z" fill="#C4001D"></path>
            </svg>
            Mistral Vibe
          </span>
        </div>
      </div>
    </section>
  );
}
