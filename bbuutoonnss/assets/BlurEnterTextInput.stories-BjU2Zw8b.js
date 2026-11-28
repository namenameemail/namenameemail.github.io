import{r,j as a}from"./iframe-BMMbdRCa.js";import{c as q}from"./index-BOZ_65rV.js";import"./preload-helper-Dp1pzeXC.js";let I=0;function d(m){const{className:l,value:n,name:t,onChange:s,changeOnBlur:g,changeOnChange:h,resetOnBlur:E,changeOnEnter:f,datalist:o,onBlur:u,...B}=m,[i,p]=r.useState(""),v=r.useMemo(()=>"input-datalist-"+I++,[]),T=r.useCallback(e=>{const y=e.target.value;p(y),h&&s(y,t)},[h,s,t]),b=r.useCallback(e=>{f&&e.key==="Enter"&&s(i,t)},[s,f,i,t]),j=r.useCallback(e=>{g?s(i,t):E&&p(n),u==null||u(e)},[u,s,g,i,n,t]);return r.useEffect(()=>{n!==i&&p(n)},[n]),a.jsxs(a.Fragment,{children:[a.jsx("input",{...B,className:q("blur-text-input",l),type:"text",list:o?v:void 0,value:i||"",onChange:T,onKeyDown:b,onBlur:j}),o&&a.jsx("datalist",{id:v,style:{pointerEvents:"none"},children:o==null?void 0:o.map(e=>a.jsx("option",{value:e,children:e},e))})]})}d.__docgenInfo={description:"",methods:[],displayName:"BlurEnterTextInput",props:{name:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string, name?: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"},{type:{name:"string"},name:"name"}],return:{name:"void"}}},description:""},changeOnBlur:{required:!1,tsType:{name:"boolean"},description:""},changeOnChange:{required:!1,tsType:{name:"boolean"},description:""},resetOnBlur:{required:!1,tsType:{name:"boolean"},description:""},changeOnEnter:{required:!1,tsType:{name:"boolean"},description:""},datalist:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""}},composes:["Omit"]};const N=["Текстовое поле с той же логикой, что у `BlurEnterNumberInput`: значение отдаётся, когда ввод закончен.","Те же флаги `changeOnBlur`, `changeOnEnter`, `changeOnChange` и `resetOnBlur`. `datalist` добавляет подсказки браузера. `onChange` получает значение и `name` поля."].join(`

`),S={component:d,args:{value:"red",changeOnBlur:!0,changeOnEnter:!0,datalist:["red","green","blue"],onChange:()=>{}},parameters:{docs:{description:{component:N}}}},c={render:function(l){const[n,t]=r.useState(l.value);return a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[a.jsx(d,{...l,value:n,onChange:t}),a.jsx("span",{children:n})]})}},V=["Commit"];var x,C,O;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: function Commit(args) {
    const [value, setValue] = React.useState(args.value);
    return <div style={{
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }}>
                <BlurEnterTextInput {...args} value={value} onChange={setValue} />
                <span>{value}</span>
            </div>;
  }
}`,...(O=(C=c.parameters)==null?void 0:C.docs)==null?void 0:O.source}}};export{c as Commit,V as __namedExportsOrder,S as default};
