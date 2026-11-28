import{r as i,j as n}from"./iframe-BMMbdRCa.js";import{B as c}from"./BlurEnterNumberInput-CPAhK1i_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BOZ_65rV.js";const l=["Числовое поле, которое отдаёт значение не на каждый символ, а когда ввод закончен.","Когда отдавать значение, настраивается флагами: `changeOnBlur` — при потере фокуса, `changeOnEnter` — по Enter, `changeOnChange` — сразу при вводе. `resetOnBlur` возвращает внешнее значение, если ввод не подтвердили."].join(`

`),h={component:c,args:{value:1,changeOnBlur:!0,changeOnEnter:!0,onChange:()=>{}},parameters:{docs:{description:{component:l}}}},e={render:function(t){const[r,m]=i.useState(t.value);return n.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[n.jsx(c,{...t,value:r,onChange:a=>{typeof a=="number"&&m(a)}}),n.jsx("span",{children:r})]})}},v=["Commit"];var s,o,u;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: function Commit(args) {
    const [value, setValue] = React.useState(args.value);
    return <div style={{
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }}>
                <BlurEnterNumberInput {...args} value={value} onChange={next => {
        if (typeof next === 'number') setValue(next);
      }} />
                <span>{value}</span>
            </div>;
  }
}`,...(u=(o=e.parameters)==null?void 0:o.docs)==null?void 0:u.source}}};export{e as Commit,v as __namedExportsOrder,h as default};
