import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as G,expect as J}from"./index-DH-M5T-F.js";import{r as c}from"./index-kmstmYw1.js";const u=c.forwardRef(function({orientation:a="horizontal",label:i,items:p,selected:m,defaultSelected:k,onSelectedChange:d,className:g,children:h,id:$,name:v,disabled:f,...y},b){const l=c.useId(),[A,M]=c.useState(k??""),V=m??A;if(p){const H=v??l,W=t=>{m===void 0&&M(t),d==null||d(t)},C=["ds-radiobutton","ds-radiobutton--group",`ds-radiobutton--${a}`,g].filter(Boolean).join(" ");return e.jsxs("fieldset",{className:C,"data-testid":"ds-radiobutton",disabled:f,children:[i?e.jsx("legend",{className:"ds-radiobutton__legend",children:i}):null,e.jsx("div",{className:"ds-radiobutton__options",children:p.map((t,_)=>{const j=`${l}-${_}`;return e.jsxs("span",{className:"ds-radiobutton__option",children:[e.jsx("input",{...y,ref:_===0?b:void 0,id:j,type:"radio",name:H,value:t.value,className:"ds-radiobutton__field",checked:V===t.value,disabled:t.disabled,onChange:()=>W(t.value)}),e.jsx("label",{className:"ds-radiobutton__label",htmlFor:j,children:t.label})]},t.value)})}),h]})}const x=$??l,w=i??h,D=["ds-radiobutton",`ds-radiobutton--${a}`,g].filter(Boolean).join(" ");return e.jsxs("span",{className:D,"data-testid":"ds-radiobutton",children:[e.jsx("input",{ref:b,id:x,type:"radio",name:v,className:"ds-radiobutton__field",disabled:f,...y}),w?e.jsx("label",{className:"ds-radiobutton__label",htmlFor:x,children:w}):null]})});u.__docgenInfo={description:"A radio button for choosing one option from a set.\n\nWithout `items`, it draws one native `input[type=radio]` (group several by giving them the same name).\nWith `items`, it draws a group with fieldset + legend — moving with the arrow keys is handled by\nthe native radios that share the same name. ref points to the input for a single radio, or to the first input for a group.",methods:[],displayName:"RadioButton",props:{orientation:{required:!1,tsType:{name:"union",raw:'"horizontal" | "vertical"',elements:[{name:"literal",value:'"horizontal"'},{name:"literal",value:'"vertical"'}]},description:"Figma: Orientation — the layout direction when used as a group (`items`).",defaultValue:{value:'"horizontal"',computed:!1}},label:{required:!1,tsType:{name:"string"},description:"For a single radio button, the text next to it; for a group, the group's title (legend)."},items:{required:!1,tsType:{name:"Array",elements:[{name:"RadioButtonOption"}],raw:"RadioButtonOption[]"},description:"If given, draws a group of radio buttons (radiogroup). A single radio button gives nothing to choose between, so you usually use this."},selected:{required:!1,tsType:{name:"string"},description:"The selected value of the group (controlled)."},defaultSelected:{required:!1,tsType:{name:"string"},description:"The value selected at first in the group (uncontrolled)."},onSelectedChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const Q={title:"Components/RadioButton",component:u,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Stack to generate",items:[{value:"css",label:"Plain CSS"},{value:"css-modules",label:"CSS Modules"},{value:"tailwind",label:"Tailwind"},{value:"shadcn",label:"shadcn/ui"}],defaultSelected:"css",orientation:"horizontal"},argTypes:{label:{control:"text"},orientation:{control:"inline-radio",options:["horizontal","vertical"]}}},r={args:{orientation:"horizontal"},play:async({canvasElement:n})=>{const a=G(n);await J(a.getByTestId("ds-radiobutton")).toBeInTheDocument()}},s={args:{orientation:"vertical"}},o={parameters:{controls:{disable:!0}},render:n=>e.jsx("div",{style:{display:"grid",gap:16},children:["horizontal","vertical"].map(a=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(u,{...n,orientation:a})},a))})};var T,B,z;r.parameters={...r.parameters,docs:{...(T=r.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  }
}`,...(z=(B=r.parameters)==null?void 0:B.docs)==null?void 0:z.source}}};var I,N,R;s.parameters={...s.parameters,docs:{...(I=s.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    orientation: "vertical"
  }
}`,...(R=(N=s.parameters)==null?void 0:N.docs)==null?void 0:R.source}}};var S,q,E,F,O;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["horizontal", "vertical"] as const).map(orientation => <div key={orientation} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <RadioButton {...args} orientation={orientation} />\r
        </div>)}\r
    </div>
}`,...(E=(q=o.parameters)==null?void 0:q.docs)==null?void 0:E.source},description:{story:"Every Figma variant side by side, to compare with Figma — Orientation.",...(O=(F=o.parameters)==null?void 0:F.docs)==null?void 0:O.description}}};const U=["Horizontal","Vertical","Matrix"];export{r as Horizontal,o as Matrix,s as Vertical,U as __namedExportsOrder,Q as default};
