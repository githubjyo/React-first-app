import React from "react"

export default class Service extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }

    }
    render() {
        return (
            <>

                <div className="card col-md-3">

                    <div className="card-header text-center">
                        <h3>Services of IT Industry</h3>
                    </div>
                    <div className="card-body text-center">
                        <img src="images/coding_img.jpg" className="img-fluid" style={{ height: '280px' }} alt="" /><br /><br />
                    </div>
                    <div className="card-footer">
                        <p><strong>Service1:</strong>{this.props.service1}</p>
                        <p><strong>Service2:</strong>{this.props.service2}</p>
                        <p><strong>Service3:</strong>{this.props.service3}</p>
                    </div>
                </div>

            </>
        )
    }
}