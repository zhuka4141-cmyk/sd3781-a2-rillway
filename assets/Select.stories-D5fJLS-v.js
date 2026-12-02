import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as U,expect as G}from"./index-DH-M5T-F.js";import{r as y}from"./index-kmstmYw1.js";const u=y.forwardRef(function({size:s="md",invalid:g=!1,label:v,helperText:d,items:h,placeholder:c,className:k,children:C,id:D,"aria-describedby":R,...m},L){const $=y.useId(),p=D??$,f=`${p}-help`,A=["ds-select",`ds-select--${s}`,k].filter(Boolean).join(" "),H=[R,d?f:null].filter(Boolean).join(" ")||void 0,P=c&&m.value===void 0&&m.defaultValue===void 0?{defaultValue:""}:{};return e.jsxs("div",{className:A,"data-testid":"ds-select",children:[v?e.jsx("label",{className:"ds-select__label",htmlFor:p,children:v}):null,e.jsxs("select",{ref:L,id:p,className:"ds-select__field","aria-invalid":g||void 0,"aria-describedby":H,...P,...m,children:[c?e.jsx("option",{value:"",disabled:!0,children:c}):null,h?h.map(t=>e.jsx("option",{value:t.value,disabled:t.disabled,children:t.label},t.value)):C]}),d?e.jsx("span",{id:f,className:g?"ds-select__help ds-select__help--invalid":"ds-select__help",children:d}):null]})});u.__docgenInfo={description:"Native select box. On mobile the phone's own picker opens, and the browser handles keyboard and screen-reader support.\nUse Dropdown only when the options need custom formatting. The ref points to the `<select>`.",methods:[],displayName:"Select",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"Figma: Invalid",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},items:{required:!1,tsType:{name:"Array",elements:[{name:"SelectOption"}],raw:"SelectOption[]"},description:"The choices. If omitted, the `<option>` elements in children are used as they are."},placeholder:{required:!1,tsType:{name:"string"},description:"Hint text shown while nothing is chosen. If given, an empty first option is added."},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const W={title:"Components/Select",component:u,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Stack",items:[{value:"css",label:"Plain CSS"},{value:"css-modules",label:"CSS Modules"},{value:"tailwind",label:"Tailwind"},{value:"shadcn",label:"shadcn/ui"}],defaultValue:"css",size:"md",invalid:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},invalid:{control:"boolean"},label:{control:"text"}}},r={args:{size:"sm"},play:async({canvasElement:n})=>{const s=U(n);await G(s.getByTestId("ds-select")).toBeInTheDocument()}},i={args:{size:"md"}},l={args:{size:"lg"}},o={args:{invalid:!0}},a={parameters:{controls:{disable:!0}},render:n=>e.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(s=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(u,{...n,size:s})},s))})};var b,x,S;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-select")).toBeInTheDocument();
  }
}`,...(S=(x=r.parameters)==null?void 0:x.docs)==null?void 0:S.source}}};var w,I,z;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(z=(I=i.parameters)==null?void 0:I.docs)==null?void 0:z.source}}};var T,_,j;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(j=(_=l.parameters)==null?void 0:_.docs)==null?void 0:j.source}}};var q,N,B;o.parameters={...o.parameters,docs:{...(q=o.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    invalid: true
  }
}`,...(B=(N=o.parameters)==null?void 0:N.docs)==null?void 0:B.source}}};var E,F,M,O,V;a.parameters={...a.parameters,docs:{...(E=a.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["sm", "md", "lg"] as const).map(size => <div key={size} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <Select {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(M=(F=a.parameters)==null?void 0:F.docs)==null?void 0:M.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(V=(O=a.parameters)==null?void 0:O.docs)==null?void 0:V.description}}};const X=["Sm","Md","Lg","Invalid","Matrix"];export{o as Invalid,l as Lg,a as Matrix,i as Md,r as Sm,X as __namedExportsOrder,W as default};
