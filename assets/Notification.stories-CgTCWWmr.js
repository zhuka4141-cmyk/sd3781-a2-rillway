import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as G,expect as J}from"./index-DH-M5T-F.js";import{r as u}from"./index-kmstmYw1.js";import{a as K}from"./i18n-BX5gp-Y6.js";const p=u.forwardRef(function({tone:a="info",variant:t="inline",dismissible:R=!1,title:d,onDismiss:m,className:W,children:g,...A},L){const O=K(),f=u.useId(),[$,H]=u.useState(!1),v=a==="danger";if($)return null;const z=["ds-notification",`ds-notification--${a}`,`ds-notification--${t}`,W].filter(Boolean).join(" ");return e.jsxs("div",{ref:L,className:z,"data-testid":"ds-notification",role:v?"alert":"status","aria-live":v?"assertive":"polite","aria-labelledby":d?f:void 0,...A,children:[e.jsx("span",{className:"ds-notification__mark","aria-hidden":!0}),e.jsxs("div",{className:"ds-notification__body",children:[d?e.jsx("p",{id:f,className:"ds-notification__title",children:d}):null,g?e.jsx("div",{className:"ds-notification__text",children:g}):null]}),R?e.jsx("button",{type:"button",className:"ds-notification__close",onClick:()=>{m==null||m(),H(!0)},"aria-label":O.dismissNotification,children:e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":!0,focusable:"false",children:e.jsx("path",{d:"M4 4l8 8M12 4l-8 8",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round"})})}):null]})});p.__docgenInfo={description:'A notification message.\n\n`danger` uses `role="alert"`, so the screen reader **interrupts** what it is saying to read it. The others use `role="status"`\nand are read after the screen reader finishes what it is saying — an informational message should not interrupt the user\'s work.',methods:[],displayName:"Notification",props:{tone:{required:!1,tsType:{name:"union",raw:'"info" | "success" | "warning" | "danger"',elements:[{name:"literal",value:'"info"'},{name:"literal",value:'"success"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"danger"'}]},description:"Figma: Tone",defaultValue:{value:'"info"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"inline" | "toast"',elements:[{name:"literal",value:'"inline"'},{name:"literal",value:'"toast"'}]},description:"Figma: Variant",defaultValue:{value:'"inline"',computed:!1}},dismissible:{required:!1,tsType:{name:"boolean"},description:"Figma: Dismissible",defaultValue:{value:"false",computed:!1}},title:{required:!1,tsType:{name:"string"},description:""},onDismiss:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called when the close button is clicked. Only matters when `dismissible` is on."},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const Y={title:"Components/Notification",component:p,tags:["autodocs"],parameters:{layout:"centered"},args:{title:"19 tokens updated",children:"4 items need review.",tone:"info",variant:"inline",dismissible:!1},argTypes:{tone:{control:"inline-radio",options:["info","success","warning","danger"]},variant:{control:"inline-radio",options:["inline","toast"]},dismissible:{control:"boolean"},title:{control:"text"}}},i={args:{tone:"info"},play:async({canvasElement:n})=>{const a=G(n);await J(a.getByTestId("ds-notification")).toBeInTheDocument()}},r={args:{tone:"success"}},o={args:{tone:"warning"}},c={args:{tone:"danger"}},l={args:{dismissible:!0}},s={parameters:{controls:{disable:!0}},render:n=>e.jsx("div",{style:{display:"grid",gap:16},children:["info","success","warning","danger"].map(a=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["inline","toast"].map(t=>e.jsx(p,{...n,tone:a,variant:t},t))},a))})};var y,h,x;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    tone: "info"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-notification")).toBeInTheDocument();
  }
}`,...(x=(h=i.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var w,b,T;r.parameters={...r.parameters,docs:{...(w=r.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    tone: "success"
  }
}`,...(T=(b=r.parameters)==null?void 0:b.docs)==null?void 0:T.source}}};var j,N,_;o.parameters={...o.parameters,docs:{...(j=o.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    tone: "warning"
  }
}`,...(_=(N=o.parameters)==null?void 0:N.docs)==null?void 0:_.source}}};var I,k,S;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    tone: "danger"
  }
}`,...(S=(k=c.parameters)==null?void 0:k.docs)==null?void 0:S.source}}};var q,B,E;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    dismissible: true
  }
}`,...(E=(B=l.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var C,F,M,V,D;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["info", "success", "warning", "danger"] as const).map(tone => <div key={tone} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["inline", "toast"] as const).map(variant => <Notification key={variant} {...args} tone={tone} variant={variant} />)}\r
        </div>)}\r
    </div>
}`,...(M=(F=s.parameters)==null?void 0:F.docs)==null?void 0:M.source},description:{story:"Every Figma variant side by side, to compare with Figma — Tone × Variant.",...(D=(V=s.parameters)==null?void 0:V.docs)==null?void 0:D.description}}};const Z=["Info","Success","Warning","Danger","Dismissible","Matrix"];export{c as Danger,l as Dismissible,i as Info,s as Matrix,r as Success,o as Warning,Z as __namedExportsOrder,Y as default};
