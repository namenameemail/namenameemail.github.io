import{r as c,j as i}from"./iframe-CRxCz9Y-.js";import{S as a}from"./SelectButtons-BRUzQwea.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C3_XpCS-.js";import"./ButtonSelect-C35omc2d.js";import"./Button-lUtCPbbw.js";const p=[{value:"a",text:"A"},{value:"b",text:"B"},{value:"c",text:"C"}],m=["Ряд кнопок выбора. Пункты берутся из `items`. Подпись и значение — из `text` и `value` или из `getText` и `getValue`. Клик вызывает `onChange`. Снаружи можно сфокусировать ряд и перейти к соседнему пункту.","Для нескольких взаимоисключающих вариантов в одну строку: режим, ось, фильтр.","Варианты: один выбранный пункт. С `nullAble` повторный клик снимает выбор. `width` задаёт ширину кнопки, `br` — ширину ряда, кнопки переносятся на следующую строку."].join(`

`),S={component:a,args:{items:p,value:"b"},parameters:{docs:{description:{component:m}}}},t={render:function(n){const[u,l]=c.useState(n.value);return i.jsx(a,{...n,value:u,onChange:e=>{typeof(e==null?void 0:e.value)=="string"&&l(e.value)}})}},b=["Chosen"];var o,s,r;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: function Chosen(args) {
    const [value, setValue] = React.useState(args.value);
    return <SelectButtons {...args} value={value} onChange={data => {
      if (typeof data?.value === 'string') setValue(data.value);
    }} />;
  }
}`,...(r=(s=t.parameters)==null?void 0:s.docs)==null?void 0:r.source}}};export{t as Chosen,b as __namedExportsOrder,S as default};
