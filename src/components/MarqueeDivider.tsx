import "./styles/MarqueeDivider.css";

interface Props {
    texts: string[];
    direction?: "left" | "right";
}

const MarqueeDivider = ({ texts, direction = "left" }: Props) => {
    const content = texts.join(" • ");
    // Duplicate enough times to fill screen
    const repeated = `${content} • `.repeat(8);

    return (
        <div className="marquee-divider">
            <div className={`marquee-track marquee-${direction}`}>
                <span className="marquee-content">{repeated}</span>
                <span className="marquee-content">{repeated}</span>
            </div>
        </div>
    );
};

export default MarqueeDivider;
