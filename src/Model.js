export default function Model({isVisible , isError = null}) {
    if (isVisible) {
            return(
                <div style={{position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh",
                    background: "rgba(0,0,0,0.6)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 9999}}>
                        <div style={{background: "white",
                            padding: "25px 40px",
                            borderRadius: "10px",
                            boxShadow: "0 0 20px rgba(0,0,0,0.4)"}}>
                                <h2 style={{color: isError !== null ? "red" : "green"}}>{isError !== null ? isError : "The Form Has Been Submitted Successfully"}</h2>
                        </div>
                </div>
            )
    }else{
        return(
            <></>
        )
    }
}