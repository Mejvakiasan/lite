  import React from "react";
  import { SectionHeading } from "../SectionHeading";

  export function Education() {
    return (
      <section id="education" className="relative px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Background">Education</SectionHeading>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl glass-strong p-6">
              <h4 className="font-display text-lg font-bold">B.Tech in NanoScience and Technology</h4>
              <p className="text-sm text-muted-foreground">K.S.Rangasamy college of technology · 2017–2021</p>
              {/* <p className="mt-3 text-sm text-muted-foreground">Focused on motion graphics, 3D, and post-production workflows.</p> */}
            </div>

            <div className="rounded-2xl glass-strong p-6">
              <h4 className="font-display text-lg font-bold">HSC</h4>
              <p className="text-sm text-muted-foreground">Infant jesus mtric hr sec school · 2016–2017</p>
              {/* <p className="mt-3 text-sm text-muted-foreground">Hands-on production, editing, and color grading coursework.</p> */}
            </div>
          </div>
        </div>
      </section>
    );
  }

  export default Education;
