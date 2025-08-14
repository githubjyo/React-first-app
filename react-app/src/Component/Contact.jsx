import React from "react"
export default class Service extends React.Component {
    constructor() {
        super()
        this.state = {
            Phone: "123-456-7890",
            address: "Nashik Maharashtra"
        }

    }
    render() {
        return (
            <>
                <div className="card col-md-3">

                    <div className="card-header text-center">
                        <h3>Contact Us</h3>
                    </div>
                    <div className="card-body text-center">
                        <img src="images/coding_img.jpg" className="img-fluid" style={{ height: '280px' }} alt="" /><br /><br />
                    </div>
                    <div className="card-footer">
                        <p><strong>Phone:</strong>{this.state.Phone}</p>
                        <p><strong>Address:</strong>{this.state.address}</p>
                    </div>
                </div>

            </>
        )
    }
}