
export default function Home(props) {
    return (
        <>

            <div className="card col-md-3">

                <div className="card-header text-center">
                    <h3>{props.heading}</h3>
                </div>
                <div className="card-body text-center">
                    <img src={props.img} className="img-fluid" style={{ height: '280px' }} alt="" /><br /><br />
                </div>
                <div className="card-footer d-flex justify-content-around">
                    <p>{props.text}</p>
                </div>
            </div>

        </>
    )
}