import{r as c,j as p}from"./iframe-CRxCz9Y-.js";import{S as a}from"./SelectDrop-Czt_do54.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C3_XpCS-.js";import"./SelectButtons-BRUzQwea.js";import"./ButtonSelect-C35omc2d.js";import"./Button-lUtCPbbw.js";const i=[{value:"a",text:"A"},{value:"b",text:"B"},{value:"c",text:"C"}],m=["Выпадающий список. На кнопке видно текущее значение, по клику открывается ряд пунктов. Стрелки меняют значение, не открывая список. Снаружи можно открыть список и поставить фокус.","Когда вариантов много и ряд кнопок не помещается: значение, устройство, пресет.","Варианты: выбранный пункт и пустое значение. Пустое подписывается `nullText`, по умолчанию `null`. `nullAble` позволяет снять выбор."].join(`

`),j={component:a,args:{items:i,value:"b"},parameters:{docs:{description:{component:m}}}},t={render:function(r){const[u,l]=c.useState(r.value);return p.jsx(a,{...r,value:u,onChange:e=>{typeof(e==null?void 0:e.value)=="string"&&l(e.value)}})}},b=["Chosen"];var n,o,s;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: function Chosen(args) {
    const [value, setValue] = React.useState(args.value);
    return <SelectDrop {...args} value={value} onChange={data => {
      if (typeof data?.value === 'string') setValue(data.value);
    }} />;
  }
}`,...(s=(o=t.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};export{t as Chosen,b as __namedExportsOrder,j as default};
