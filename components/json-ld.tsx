export default function JsonLd({siteUrl}:{siteUrl:string}){
 const data={"@context":"https://schema.org","@type":"Organization",name:"WhiteSea Labs",url:siteUrl,logo:siteUrl+"/whitesea-logo.png",description:"WhiteSea Labs helps businesses with AI engineering, software product development, business automation, and digital transformation.",email:"contact@whitesealabs.com",sameAs:["https://www.linkedin.com/company/whitesea-labs","https://www.instagram.com/whitesealabs/","https://www.facebook.com/whitesealabs"]};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/>;
}
