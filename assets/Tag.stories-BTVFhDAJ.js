import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as Q,expect as U}from"./index-DH-M5T-F.js";import{r as y}from"./index-kmstmYw1.js";import{a as X}from"./i18n-BX5gp-Y6.js";const p=y.forwardRef(function({tone:s="neutral",size:r="md",dismissible:g=!1,icon:f,onDismiss:m,dismissLabel:W,className:O,children:u,...$},G){const v=X(),[H,J]=y.useState(!1);if(H)return null;const K=["ds-tag",`ds-tag--${s}`,`ds-tag--${r}`,g&&"ds-tag--dismissible",O].filter(Boolean).join(" "),P=W??v.remove(typeof u=="string"?u:v.tag);return e.jsxs("span",{ref:G,className:K,"data-testid":"ds-tag",...$,children:[f?e.jsx("span",{className:"ds-tag__icon","aria-hidden":!0,children:f}):null,e.jsx("span",{className:"ds-tag__text",children:u}),g?e.jsx("button",{type:"button",className:"ds-tag__dismiss","aria-label":P,onClick:()=>{m==null||m(),J(!0)},children:e.jsx("svg",{viewBox:"0 0 16 16",width:"12",height:"12","aria-hidden":!0,focusable:"false",children:e.jsx("path",{d:"M4 4l8 8M12 4l-8 8",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round"})})}):null]})});p.__docgenInfo={description:`Category or filter label. If it can be removed (dismissible), a × button follows the text.
Only the ×, not the whole tag, is a button, so pressing the tag and removing it never get mixed up.`,methods:[],displayName:"Tag",props:{tone:{required:!1,tsType:{name:"union",raw:'"neutral" | "info" | "success" | "warning" | "danger"',elements:[{name:"literal",value:'"neutral"'},{name:"literal",value:'"info"'},{name:"literal",value:'"success"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"danger"'}]},description:"Figma: Tone",defaultValue:{value:'"neutral"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},dismissible:{required:!1,tsType:{name:"boolean"},description:"Figma: Dismissible — adds a remove button.",defaultValue:{value:"false",computed:!1}},icon:{required:!1,tsType:{name:"ReactNode"},description:"Figma: Icon"},onDismiss:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called when the remove button is pressed. After it is called, the tag removes itself."},dismissLabel:{required:!1,tsType:{name:"string"},description:'Accessible name of the remove button (what screen readers announce). Defaults to "Remove <text>".'},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const ae={title:"Components/Tag",component:p,tags:["autodocs"],parameters:{layout:"centered"},args:{children:"semantic",tone:"neutral",size:"md",dismissible:!1},argTypes:{tone:{control:"select",options:["neutral","info","success","warning","danger"]},size:{control:"inline-radio",options:["sm","md"]},dismissible:{control:"boolean"},icon:{control:!1}}},t={args:{tone:"neutral"},play:async({canvasElement:n})=>{const s=Q(n);await U(s.getByTestId("ds-tag")).toBeInTheDocument()}},o={args:{tone:"info"}},i={args:{tone:"success"}},l={args:{tone:"warning"}},c={args:{tone:"danger"}},d={args:{dismissible:!0}},a={parameters:{controls:{disable:!0}},render:n=>e.jsx("div",{style:{display:"grid",gap:16},children:["neutral","info","success","warning","danger"].map(s=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["sm","md"].map(r=>e.jsx(p,{...n,tone:s,size:r},r))},s))})};var h,b,x;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    tone: "neutral"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tag")).toBeInTheDocument();
  }
}`,...(x=(b=t.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var w,T,j;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    tone: "info"
  }
}`,...(j=(T=o.parameters)==null?void 0:T.docs)==null?void 0:j.source}}};var S,I,_;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    tone: "success"
  }
}`,...(_=(I=i.parameters)==null?void 0:I.docs)==null?void 0:_.source}}};var N,z,q;l.parameters={...l.parameters,docs:{...(N=l.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    tone: "warning"
  }
}`,...(q=(z=l.parameters)==null?void 0:z.docs)==null?void 0:q.source}}};var k,B,E;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    tone: "danger"
  }
}`,...(E=(B=c.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var F,C,D;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    dismissible: true
  }
}`,...(D=(C=d.parameters)==null?void 0:C.docs)==null?void 0:D.source}}};var M,R,A,L,V;a.parameters={...a.parameters,docs:{...(M=a.parameters)==null?void 0:M.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["neutral", "info", "success", "warning", "danger"] as const).map(tone => <div key={tone} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["sm", "md"] as const).map(size => <Tag key={size} {...args} tone={tone} size={size} />)}\r
        </div>)}\r
    </div>
}`,...(A=(R=a.parameters)==null?void 0:R.docs)==null?void 0:A.source},description:{story:"Every Figma variant side by side, to compare with Figma — Tone × Size.",...(V=(L=a.parameters)==null?void 0:L.docs)==null?void 0:V.description}}};const ne=["Neutral","Info","Success","Warning","Danger","Dismissible","Matrix"];export{c as Danger,d as Dismissible,o as Info,a as Matrix,t as Neutral,i as Success,l as Warning,ne as __namedExportsOrder,ae as default};
