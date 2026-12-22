import React, { Component } from 'react'
import GetJsonData from './components/GetJsonData'
import GetManualData from './components/GetManualData.js'
import AboutFishbone from './components/AboutFishbone'
import FishboneGallery from './components/FishboneGallery'
import { Route, Switch } from 'react-router-dom'
import NoMatch from '../components/NoMatch'
import './FishboneStyling.css'

export default class Fishbone extends Component {
    constructor(props) {
        super(props);
        this.goToManual = this.goToManual.bind(this);
        this.goToJson = this.goToJson.bind(this);
        this.state = {
            isActive: "about"
        }
    }
    getActive = (page) => {
        this.setState({ isActive: page })
    }
    goToManual(e) {
        e.preventDefault();
        this.makeActive("manual")
        this.props.history.push(`${this.props.match.url}/manual`);
    }
    goToJson(e) {
        e.preventDefault();
        this.makeActive("json")
        this.props.history.push(`${this.props.match.url}/json`);
    }
    makeActive = (val) => {
        this.setState({ isActive: val })
    }
    preventDefault = (event) => event.preventDefault();
    render() {
        let fishboneRoutes = (
            <Switch>
                <Route exact path={`${this.props.match.url}`} render={(props) => <FishboneGallery {...props} />} />
                <Route exact path={`${this.props.match.url}/about`} render={(props) => <AboutFishbone {...props} goToManual={this.goToManual} goToJson={this.goToJson} getActive={this.getActive} />} />
                <Route exact path={`${this.props.match.url}/manual`} render={(props) => <GetManualData {...props} getActive={this.getActive} />} />
                <Route exact path={`${this.props.match.url}/json`} render={(props) => <GetJsonData {...props} getActive={this.getActive} />} />
                <Route>
                    <NoMatch />
                </Route>
            </Switch>
        )

        return (
            <div className='fishbone-container-main'>
                <div className='fishbone-container'>
                    {fishboneRoutes}
                </div>
            </div>
        )
    }
}
