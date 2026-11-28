import{r as c,R as h,j as n}from"./iframe-CRxCz9Y-.js";import{c as f}from"./index-C3_XpCS-.js";import"./preload-helper-Dp1pzeXC.js";class o extends c.Component{constructor(a){super(a),this.dropRef=h.createRef(),this.dragCounter=0,this.handleDrag=e=>{e.preventDefault(),e.stopPropagation()},this.handleDragIn=e=>{var r;e.preventDefault(),e.stopPropagation(),this.dragCounter++,(r=e.dataTransfer)!=null&&r.items&&e.dataTransfer.items.length>0&&this.setState({drag:!0})},this.handleDragOut=e=>{e.preventDefault(),e.stopPropagation(),this.dragCounter--,this.dragCounter===0&&this.setState({drag:!1})},this.handleDrop=e=>{var r,t,i;e.preventDefault(),e.stopPropagation(),this.setState({drag:!1}),(r=e.dataTransfer)!=null&&r.files&&e.dataTransfer.files.length>0&&((i=(t=this.props).onDrop)==null||i.call(t,e.dataTransfer.files),e.dataTransfer.clearData(),this.dragCounter=0)},this.state={drag:!1}}componentDidMount(){const a=this.dropRef.current;a&&(a.addEventListener("dragenter",this.handleDragIn),a.addEventListener("dragleave",this.handleDragOut),a.addEventListener("dragover",this.handleDrag),a.addEventListener("drop",this.handleDrop))}componentWillUnmount(){const a=this.dropRef.current;a&&(a.removeEventListener("dragenter",this.handleDragIn),a.removeEventListener("dragleave",this.handleDragOut),a.removeEventListener("dragover",this.handleDrag),a.removeEventListener("drop",this.handleDrop))}render(){return n.jsxs("div",{className:f("drag-n-drop",this.props.className),ref:this.dropRef,children:[this.state.drag&&n.jsx("div",{className:"drag-n-drop-overlay"}),this.props.children]})}}o.__docgenInfo={description:"",methods:[{name:"handleDrag",docblock:null,modifiers:[],params:[{name:"e",optional:!1,type:{name:"DragEvent",alias:"DragEvent"}}],returns:null},{name:"handleDragIn",docblock:null,modifiers:[],params:[{name:"e",optional:!1,type:{name:"DragEvent",alias:"DragEvent"}}],returns:null},{name:"handleDragOut",docblock:null,modifiers:[],params:[{name:"e",optional:!1,type:{name:"DragEvent",alias:"DragEvent"}}],returns:null},{name:"handleDrop",docblock:null,modifiers:[],params:[{name:"e",optional:!1,type:{name:"DragEvent",alias:"DragEvent"}}],returns:null}],displayName:"DropFile",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const g=["Зона, куда бросают файлы. `onDrop` получает список файлов. Пока файл над зоной, у блока состояние `drag`: поверх содержимого кладётся слой, по нему можно сменить вид.","Для загрузки картинки или проекта перетаскиванием в панель.","Варианты: пустая зона или зона со своим содержимым через `children`."].join(`

`),E={component:o,parameters:{docs:{description:{component:g}}}},s={render:function(){const[a,e]=c.useState("");return n.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[n.jsx(o,{className:"drop-file-story",onDrop:r=>{var t;e(((t=r[0])==null?void 0:t.name)??"")},children:"drop"}),n.jsx("span",{children:a})]})}},N=["Drop"];var d,l,p;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: function Drop() {
    const [fileName, setFileName] = React.useState('');
    return <div style={{
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }}>
                <DropFile className="drop-file-story" onDrop={files => {
        setFileName(files[0]?.name ?? '');
      }}>
                    drop
                </DropFile>
                <span>{fileName}</span>
            </div>;
  }
}`,...(p=(l=s.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};export{s as Drop,N as __namedExportsOrder,E as default};
