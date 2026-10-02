import { createFileRoute } from "@tanstack/react-router";
import { Cloud, FileText, Github } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { AudioClipPlayer, type AudioClip } from "@/components/AudioClipPlayer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/aphavoice")({
  head: () => ({
    meta: [
      { title: "AphaVoice — Al Varrel Putra Kusuma" },
      {
        name: "description",
        content:
          "AphaVoice is a specialized Text-to-Speech (TTS) model designed to simulate non-fluent aphasic speech for medical student training and clinical simulation. Playback samples only.",
      },
      { property: "og:title", content: "AphaVoice — Al Varrel Putra Kusuma" },
      {
        property: "og:description",
        content:
          "AphaVoice is a specialized Text-to-Speech (TTS) model designed to simulate non-fluent aphasic speech for medical student training and clinical simulation. Playback samples only.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <AphaVoicePage />
    </SiteLayout>
  ),
});

const GITHUB = "https://github.com/varrelkusuma/AphaVoice";
const HUGGINGFACE = "https://huggingface.co/varrelkusuma/AphaVoice";
const PAPER =
  "https://drive.google.com/file/d/1OiwyrWNNmsclzk7zCmcAKJA-mKWGMu4Y/view?usp=sharing";
const FIGURE =
  "https://res.cloudinary.com/dwgwif5hc/image/upload/v1781012643/AphaVoice-TTS_inbjkx.jpg";

const PROMPT = "I want to order a salad with chicken for lunch.";
const PROMPT2 = "I need a slice of pizza for dinner tonight.";

const models: {
  id: "accent" | "emotion" | "aphasia";
  label: string;
  summary: string;
  clips: AudioClip[];
}[] = [
  {
    id: "accent",
    label: "Accent",
    summary:
      "Same prompt, different accents. Use this tab to hear how speaker identity and accent shift while the wording stays fixed. This demo is for female model, but AphaVoice supports both Male and Female speakers.",
    clips: [
      {
        id: "indian-female",
        label: "Indian",
        prompt: PROMPT,
        tags: ["Accent"],
        src: "/aphavoice/accent/indian.wav",
      },
      {
        id: "mandarin-female",
        label: "Mandarin",
        prompt: PROMPT,
        tags: ["Accent"],
        src: "/aphavoice/accent/mandarin.wav",
      },
      {
        id: "korean-female",
        label: "Korean",
        prompt: PROMPT,
        tags: ["Accent"],
        src: "/aphavoice/accent/korean.wav",
      },
      {
        id: "spanish-female",
        label: "Spanish",
        prompt: PROMPT,
        tags: ["Accent"],
        src: "/aphavoice/accent/spanish.wav",
      },
      {
        id: "vietnamese-female",
        label: "Vietnamese",
        prompt: PROMPT,
        tags: ["Accent"],
        src: "/aphavoice/accent/vietnamese.wav",
      },
    ],
  },
  {
    id: "emotion",
    label: "Emotion",
    summary:
      "Same prompt, different affective prosody. These clips keep speaker and wording constant and only change emotional delivery. This demo is for female model, but AphaVoice supports both Male and Female speakers.",
    clips: [
      {
        id: "happy-female",
        label: "Happy",
        prompt: PROMPT,
        tags: ["Emotion"],
        src: "/aphavoice/emotion/happy.wav",
      },
      {
        id: "angry-female",
        label: "Angry",
        prompt: PROMPT,
        tags: ["Emotion"],
        src: "/aphavoice/emotion/angry.wav",
      },
      {
        id: "sad-female",
        label: "Sad",
        prompt: PROMPT,
        tags: ["Emotion"],
        src: "/aphavoice/emotion/sad.wav",
      },
      {
        id: "surprise-female",
        label: "Surprise",
        prompt: PROMPT,
        tags: ["Emotion"],
        src: "/aphavoice/emotion/surprise.wav",
      },
    ],
  },
  {
    id: "aphasia",
    label: "Aphasia",
    summary:
      "Non-fluent aphasic speech simulation for clinical training. The aphasia model injects dysfluencies (false starts, repetitions, fillers) and slows speaking rate while keeping the speaker identity stable.",
    clips: [
      {
        id: "male-model",
        label: "Male Model",
        prompt: PROMPT,
        tags: ["Aphasia"],
        src: "/aphavoice/aphasia/male.wav",
      },
      {
        id: "male-model-2",
        label: "Male Model",
        prompt: PROMPT2,
        tags: ["Aphasia"],
        src: "/aphavoice/aphasia/male-2.wav",
      },
      {
        id: "female-model",
        label: "Female Model",
        prompt: PROMPT,
        tags: ["Aphasia"],
        src: "/aphavoice/aphasia/female.wav",
      },
      {
        id: "female-model-2",
        label: "Female Model",
        prompt: PROMPT2,
        tags: ["Aphasia"],
        src: "/aphavoice/aphasia/female-2.wav",
      },
    ],
  },
];

function AphaVoicePage() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
          IEEE SLT 2026 · Speech AI
        </p>
        <h2 className="text-2xl font-serif font-semibold pb-2 border-b border-border">
          AphaVoice
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Text-to-speech models for aphasia patient simulation. Research is done by:{" "}
          <strong className="text-foreground font-medium">Al Varrel Putra Kusuma</strong>, Fernando
          Bello, Joshua Brown (Imperial College London).
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium no-underline hover:bg-accent"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={HUGGINGFACE}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium no-underline hover:bg-accent"
          >
            <Cloud className="h-4 w-4" />
            Hugging Face
          </a>
          <a
            href={PAPER}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium no-underline hover:bg-accent"
          >
            <FileText className="h-4 w-4" />
            Paper
          </a>
        </div>
      </header>

      <section className="space-y-4 text-[15px] leading-7">
        <p>
          AphaVoice is a specialized Text-to-Speech (TTS) model designed to simulate non-fluent aphasic speech for medical student training and clinical simulation. AphaVoice fine-tunes the non-autoregressive architecture of Matcha-TTS to accurately map the distinct temporal and phonetic dysfluencies characteristic of post-stroke aphasia.
        </p>
        <p>
          Alongside that clinical model, two additional models were built for accent and emotion prosody. This models were built for latent shift experiment, but the checkpoints are given for further research by others.
        </p>
        <figure className="rounded-lg border border-border bg-white overflow-hidden">
          <img
            src={FIGURE}
            alt="AphaVoice text-to-speech pipeline overview"
            className="w-full h-auto object-contain"
          />
        </figure>
      </section>

      <section className="space-y-4">
        <div className="pb-2 border-b border-border">
          <h3 className="text-xl font-serif font-semibold">Audio samples</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Each tab uses the same prompt so differences come from the model, not the text. Press
            play to hear a clip (only works one at a time). If you plan to use the model, please refer to the HuggingFace and GitHub.
          </p>
        </div>

        <Tabs
          defaultValue="aphasia"
          onValueChange={() => setPlayingId(null)}
        >
          <TabsList className="h-auto flex-wrap">
            {models.map((model) => (
              <TabsTrigger key={model.id} value={model.id}>
                {model.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {models.map((model) => (
            <TabsContent key={model.id} value={model.id} className="mt-4 space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">{model.summary}</p>
              {model.clips.map((clip) => (
                <AudioClipPlayer
                  key={clip.id}
                  clip={clip}
                  isActive={playingId === clip.id}
                  onPlay={setPlayingId}
                  onStop={() => setPlayingId(null)}
                />
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </article>
  );
}
