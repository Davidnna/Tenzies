export default function Die(props) {
    const styles = {
        backgroundColor: props.isHeld ? "#59E391" : "white"
    }

    // Pip positions for each die face (1-6)
    const pipMap = {
        1: [4],
        2: [0, 8],
        3: [0, 4, 8],
        4: [0, 2, 6, 8],
        5: [0, 2, 4, 6, 8],
        6: [0, 2, 3, 5, 6, 8]
    }

    return (
        <button
            className="die-btn"
            style={styles}
            onClick={props.hold}
            aria-pressed={props.isHeld}
            aria-label={`Die with value ${props.value}, ${props.isHeld ? "held" : "not held"}`}
            disabled={props.disabled}
        >
            <span className="die-face">
                {[...Array(9)].map((_, i) => (
                    <span
                        key={i}
                        className={`pip${props.value ? (pipMap[props.value].includes(i) ? " filled" : "") : ""}`}
                    />
                ))}
            </span>
        </button>
    )
}