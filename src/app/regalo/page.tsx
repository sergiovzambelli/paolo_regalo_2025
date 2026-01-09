import Image from "next/image";

export default function Regalo() {
    return (
        <div className="regalo-container">
            <p className="regalo-message">
                Stai prendendo il volo nella tua carriera e noi abbiamo pensato di vivere insieme una piccola esercitazione.
            </p>
            <div className="regalo-image-wrapper">
                <Image
                    src="/elicottero.png"
                    alt="Elicottero"
                    width={400}
                    height={300}
                    className="regalo-image"
                    priority
                />
            </div>
            <p className="regalo-signature">Sergio&amp;Sergio</p>
        </div>
    );
}
