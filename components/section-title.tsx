export default function SectionTitle({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){
 return <div className="max-w-[700px]"><p className="kicker">{eyebrow}</p><h2 className="display mt-6 text-[clamp(36px,5vw,68px)]">{title}</h2>{description&&<p className="copy mt-6 max-w-[560px]">{description}</p>}</div>;
}
