import { ProgramCard } from '@/entities/program-card'
import { programTypes } from '@/shared/lib'

export default function SelectProgram(){
    return(
        <main className="program-page">
            <section className="program-intro" aria-labelledby="program-page-title">
                <div>
                    <p className="eyebrow">Training system / 01 — choose your discipline</p>
                    <h1 id="program-page-title" className="program-intro__title">
                        Train with
                        <br />
                        <em>intention.</em>
                    </h1>
                    <p className="program-intro__description">
                        Start with the way you train. Your discipline shapes the data we collect,
                        the decisions we make and the work that goes into every session.
                    </p>
                </div>

                <aside className="program-intro__aside" aria-label="About the training system">
                    <span className="program-intro__aside-label">The Ironlogic approach</span>
                    <p className="program-intro__aside-copy">
                        No one-size-fits-all templates. Choose a training direction and build
                        from your own numbers, history and capacity.
                    </p>
                    <div className="program-intro__aside-index">
                        <strong>01</strong>
                        <span>Choose your starting point</span>
                    </div>
                </aside>
            </section>

            <section className="program-grid" aria-label="Available training programs">
                {programTypes.map((program, index)=>(
                    <ProgramCard
                        key={program.type}
                        index={String(index+1).padStart(2, '0')}
                        variant={program.type}
                        title={program.title}
                        description={program.description}
                        available={program.available}
                        href="/profile"
                    />
                ))}
            </section>

            <p className="program-note">
                More training disciplines are being prepared. Powerlifting is available in this build.
            </p>
        </main>
    )
}