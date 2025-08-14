
export default function About(props) {
    return (
        <>


            <div className="card col-md-3">

                <div className="card-header text-center">
                    <h3>About IT industry</h3>
                </div>
                <div className="card-body text-center">
                    <img src="images/coding_img.jpg" className="img-fluid" style={{ height: '280px' }} alt="" /><br /><br />
                </div>
                <div className="card-footer">
                    <p><strong>name:</strong>{props.name}</p>
                    <p><strong>email:</strong>{props.email}</p>
                    <p><strong>role:</strong>{props.role}</p>
                </div>
            </div>
        </>
    )
}