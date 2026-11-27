import { usePlussContext } from "../contexts/PlussContext"
import Kartya from "./Kartya"

export default function Kartyak(){

    const {plussList, load, error} = usePlussContext()

    if(load){
        return(<p>Termékek betöltése...</p>)
    }
    if(error){
        return(<p>{error}</p>)
    }
    if (plussList.length === 0) 
        return <p>Nincs megjeleníthető plüss.</p>

    return(
        <div className="kartyak">
            {plussList.map((adat) => {
                return(
                    <Kartya
                        adat= {adat}
                        key= {adat.id}
                    />
                )
            })}
        </div>
    )
}