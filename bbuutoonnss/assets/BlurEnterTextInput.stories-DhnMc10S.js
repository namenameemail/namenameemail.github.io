import{r as s,j as a}from"./iframe-CRxCz9Y-.js";import{c as B}from"./index-C3_XpCS-.js";import"./preload-helper-Dp1pzeXC.js";let I=0;function d(m){const{className:l,value:n,name:t,onChange:r,changeOnBlur:g,changeOnChange:h,resetOnBlur:O,changeOnEnter:f,datalist:o,onBlur:u,...T}=m,[i,p]=s.useState(""),v=s.useMemo(()=>"input-datalist-"+I++,[]),b=s.useCallback(e=>{const y=e.target.value;p(y),h&&r(y,t)},[h,r,t]),j=s.useCallback(e=>{f&&e.key==="Enter"&&r(i,t)},[r,f,i,t]),q=s.useCallback(e=>{g?r(i,t):O&&p(n),u==null||u(e)},[u,r,g,i,n,t]);return s.useEffect(()=>{n!==i&&p(n)},[n]),a.jsxs(a.Fragment,{children:[a.jsx("input",{...T,className:B("blur-text-input",l),type:"text",list:o?v:void 0,value:i||"",onChange:b,onKeyDown:j,onBlur:q}),o&&a.jsx("datalist",{id:v,style:{pointerEvents:"none"},children:o==null?void 0:o.map(e=>a.jsx("option",{value:e,children:e},e))})]})}d.__docgenInfo={description:"",methods:[],displayName:"BlurEnterTextInput",props:{name:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string, name?: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"},{type:{name:"string"},name:"name"}],return:{name:"void"}}},description:""},changeOnBlur:{required:!1,tsType:{name:"boolean"},description:""},changeOnChange:{required:!1,tsType:{name:"boolean"},description:""},resetOnBlur:{required:!1,tsType:{name:"boolean"},description:""},changeOnEnter:{required:!1,tsType:{name:"boolean"},description:""},datalist:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""}},composes:["Omit"]};const _=["Текст с тем же подтверждением, что у числа. `datalist` даёт подсказки браузера. В `onChange` приходят значение и `name`.","Для имени, подписи, цвета словом.","Варианты: подтверждение по blur, по Enter, сразу при вводе, сброс при уходе фокуса. С подсказками или без."].join(`

`),S={component:d,args:{value:"red",changeOnBlur:!0,changeOnEnter:!0,datalist:["red","green","blue"],onChange:()=>{}},parameters:{docs:{description:{component:_}}}},c={render:function(l){const[n,t]=s.useState(l.value);return a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[a.jsx(d,{...l,value:n,onChange:t}),a.jsx("span",{children:n})]})}},V=["Commit"];var x,C,E;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(E=(C=c.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};export{c as Commit,V as __namedExportsOrder,S as default};
