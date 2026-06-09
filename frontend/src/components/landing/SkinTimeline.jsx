import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import DisplayHeading from "../DisplayHeading";
import Skeleton from "../Skeleton";
import HeroVideoDialog from "../effects/HeroVideoDialog";
import { fetchVideos } from "../../services/api";
import { staggerContainer, fadeUp } from "../../lib/motion-presets";

export default function SkinTimeline() {
  const [videos, setVideos] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    fetchVideos()
      .then((d) => active && setVideos(d.videos))
      .catch((e) => active && setError(e.message));
    return () => {
      active = false;
    };
  }, []);

  return (
    <Reveal as="section" id="timeline" className="max-w-6xl mx-auto px-4 md:px-8 py-24">
      <div className="max-w-2xl mb-12">
        <Eyebrow>The series</Eyebrow>
        <DisplayHeading level={2}>What month you're in changes everything.</DisplayHeading>
        <p className="mt-4 text-[color:var(--text-2)] leading-relaxed">
          A narrated series on the post-Accutane skin timeline. Short. Honest. No before-and-afters
          that don't apply to you.
        </p>
      </div>

      {error && (
        <div className="card flex items-center gap-3">
          <Icon icon="lucide:alert-circle" className="w-5 h-5 text-red-500" />
          <span className="text-sm text-[color:var(--text-2)]">Couldn't load the series. {error}</span>
        </div>
      )}

      {!videos && !error && (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="card">
              <Skeleton variant="rect" className="aspect-video w-full mb-4" />
              <Skeleton variant="text" lines={2} />
            </div>
          ))}
        </div>
      )}

      {videos && videos.length === 0 && (
        <div className="card text-center py-16">
          <Icon icon="lucide:video-off" className="w-8 h-8 mx-auto text-[color:var(--text-2)]" />
          <p className="mt-3 text-sm text-[color:var(--text-2)]">No episodes yet. The first drops soon.</p>
        </div>
      )}

      {videos && videos.length > 0 && (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
        >
          {videos.map((v) => (
            <motion.article key={v.id} variants={fadeUp} className="card tile-feature flex flex-col">
              <HeroVideoDialog
                className="rounded-2xl overflow-hidden"
                videoSrc={v.videoUrl}
                thumbnailSrc={v.thumbnailUrl}
                thumbnailAlt={v.title}
              />
              <span className="mt-4 pill self-start">{v.timelineLabel}</span>
              <h3 className="mt-3 text-lg font-semibold leading-snug">{v.title}</h3>
              <p className="mt-2 text-sm text-[color:var(--text-2)] leading-relaxed flex-1">
                {v.description}
              </p>
              <span className="mt-4 text-xs text-[color:var(--text-2)] tabular-nums">
                {Math.floor(v.durationSeconds / 60)}:{String(v.durationSeconds % 60).padStart(2, "0")}
              </span>
            </motion.article>
          ))}
        </motion.div>
      )}
    </Reveal>
  );
}