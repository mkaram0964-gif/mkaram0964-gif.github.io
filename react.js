
function TechBadge(props){
    return <div className="react-badge">{props.name}</div>;
}

function ProjectHighlight(props){
    return <div className="react-badge">{props.text}</div>;
}

function ContactInfo(props){
    return <div className="react-badge">{props.label}</div>;
}

function ReactSection(){
    return(
        <div className="react-proof">
            <TechBadge name="Composant React 1 : TechBadge" />
            <ProjectHighlight text="Composant React 2 : ProjectHighlight" />
            <ContactInfo label="Composant React 3 : ContactInfo" />
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("react-components-proof")).render(<ReactSection />);
