import Reveal from "@/components/Reveal";
import TEXTES from "@/lib/ecofert-uree.json";
import "./EcofertUree.css";

/**
 * « Urée et ECOFERT® », sur la page ECOFERT® (technologies/fertilisation) : le
 * comparatif que Gabriel a envoyé en français, italien et anglais, repris mot
 * pour mot. Les onze autres langues en sont la traduction, non relue par des
 * personnes dont c'est la langue maternelle.
 */
export default function EcofertUree({ langue }: { langue: string }) {
  const x = TEXTES[langue as keyof typeof TEXTES] ?? TEXTES.fr;
  const [critere, uree, ecofert] = x.head;

  return (
    <Reveal>
      <section className="tech-section eu">
        <h2>{x.title}</h2>
        <p>{x.intro}</p>
        <table className="eu-table">
          <thead>
            <tr>
              <th scope="col">{critere}</th>
              <th scope="col">{uree}</th>
              <th scope="col">{ecofert}</th>
            </tr>
          </thead>
          <tbody>
            {x.rows.map(([nom, a, b]) => (
              <tr key={nom}>
                <th scope="row">{nom}</th>
                <td data-colonne={uree}>{a}</td>
                <td data-colonne={ecofert}>{b}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">{x.losses[0]}</th>
              <td colSpan={2}>{x.losses[1]}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </Reveal>
  );
}
