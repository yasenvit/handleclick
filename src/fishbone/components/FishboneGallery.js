import React, { Component } from 'react'
import { Link } from 'react-router-dom'
import { Info, Edit, Code } from '@material-ui/icons'
import '../FishboneStyling.css'

export default class FishboneGallery extends Component {
    constructor(props) {
        super(props)
        this.state = {
            options: [
                {
                    id: 'about',
                    title: 'About Diagram',
                    description: 'Learn about Ishikawa (fishbone) diagrams and how they help with root cause analysis',
                    icon: Info,
                    path: `${this.props.match.url}/about`,
                    color: '#556cd6'
                },
                {
                    id: 'manual',
                    title: 'Create Manually',
                    description: 'Build your Ishikawa diagram by manually entering causes and effects',
                    icon: Edit,
                    path: `${this.props.match.url}/manual`,
                    color: '#ff7043'
                },
                {
                    id: 'json',
                    title: 'JSON Creation',
                    description: 'Import or paste JSON data to create your Ishikawa diagram',
                    icon: Code,
                    path: `${this.props.match.url}/json`,
                    color: '#26a69a'
                }
            ]
        }
    }

    render() {
        return (
            <div className="fishbone-gallery">
                <div className="fishbone-gallery-header">
                    <h1>Ishikawa Diagram</h1>
                    <h3>Print / PDF friendly tool</h3>
                    <p>Choose how you'd like to create your diagram</p>
                </div>
                <div className="fishbone-gallery-grid">
                    {this.state.options.map(option => {
                        const IconComponent = option.icon
                        return (
                            <Link key={option.id} to={option.path} className="fishbone-card-link">
                                <div className="fishbone-card" style={{ '--accent-color': option.color }}>
                                    <div className="fishbone-card-icon">
                                        <IconComponent />
                                    </div>
                                    <h2 className="fishbone-card-title">{option.title}</h2>
                                    <p className="fishbone-card-description">{option.description}</p>
                                    <div className="fishbone-card-cta">Start →</div>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        )
    }
}
