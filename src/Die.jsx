export default function Die(props) {

    const color = props.isHeld ? "#59E391" : "white"

    return (
        <button disabled={props.isGameWon} style={{backgroundColor: color}} onClick={() => props.func(props.id)}>{props.value}</button>
    )
}