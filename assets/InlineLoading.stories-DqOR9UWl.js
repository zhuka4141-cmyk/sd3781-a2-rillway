import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as R,expect as q}from"./index-DH-M5T-F.js";import{r as C}from"./index-kmstmYw1.js";import{a as D}from"./i18n-BX5gp-Y6.js";const l=C.forwardRef(function({status:a="active",description:L,className:N,children:S,...E},B){const M=["ds-inlineloading",`ds-inlineloading--${a}`,N].filter(Boolean).join(" "),c=D(),A={active:c.processing,finished:c.done,error:c.failed,inactive:""}[a],d=L??A;return e.jsxs("div",{ref:B,className:M,"data-testid":"ds-inlineloading",role:"status","aria-live":"polite",...E,children:[a!=="inactive"?e.jsx("svg",{className:"ds-inlineloading__icon",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":!0,focusable:"false",children:a==="active"?e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"8",cy:"8",r:"6",className:"ds-inlineloading__track"}),e.jsx("circle",{cx:"8",cy:"8",r:"6",className:"ds-inlineloading__arc"})]}):a==="finished"?e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),e.jsx("path",{d:"M4.8 8.3l2.2 2.2 4.2-4.6",className:"ds-inlineloading__mark",strokeWidth:"1.6",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})]}):e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),e.jsx("path",{d:"M8 4.5v4.2M8 11v.3",className:"ds-inlineloading__mark",strokeWidth:"1.7",strokeLinecap:"round"})]})}):null,d?e.jsx("span",{className:"ds-inlineloading__text",children:d}):null,S]})});l.__docgenInfo={description:`A small progress indicator that sits next to a button or form.
It shows the status with both an icon shape (spinner, check mark, exclamation mark) and text — never by color alone.`,methods:[],displayName:"InlineLoading",props:{status:{required:!1,tsType:{name:"union",raw:'"active" | "finished" | "error" | "inactive"',elements:[{name:"literal",value:'"active"'},{name:"literal",value:'"finished"'},{name:"literal",value:'"error"'},{name:"literal",value:'"inactive"'}]},description:"Figma: Status",defaultValue:{value:'"active"',computed:!1}},description:{required:!1,tsType:{name:"string"},description:'Text shown next to the status. For example: "Saving", "Saved".'},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const $={title:"Components/InlineLoading",component:l,tags:["autodocs"],parameters:{layout:"centered"},args:{description:"Reading Figma",status:"active"},argTypes:{description:{control:"text"},status:{control:"inline-radio",options:["active","finished","error","inactive"]}}},r={args:{status:"active"},play:async({canvasElement:n})=>{const a=R(n);await q(a.getByTestId("ds-inlineloading")).toBeInTheDocument()}},t={args:{status:"finished"}},i={args:{status:"error"}},o={args:{status:"inactive"}},s={parameters:{controls:{disable:!0}},render:n=>e.jsx("div",{style:{display:"grid",gap:16},children:["active","finished","error","inactive"].map(a=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(l,{...n,status:a})},a))})};var m,p,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    status: "active"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-inlineloading")).toBeInTheDocument();
  }
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var g,v,h;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    status: "finished"
  }
}`,...(h=(v=t.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var x,f,y;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    status: "error"
  }
}`,...(y=(f=i.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var j,_,I;o.parameters={...o.parameters,docs:{...(j=o.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    status: "inactive"
  }
}`,...(I=(_=o.parameters)==null?void 0:_.docs)==null?void 0:I.source}}};var k,w,T,F,b;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["active", "finished", "error", "inactive"] as const).map(status => <div key={status} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <InlineLoading {...args} status={status} />\r
        </div>)}\r
    </div>
}`,...(T=(w=s.parameters)==null?void 0:w.docs)==null?void 0:T.source},description:{story:"Every Figma variant side by side, to compare with Figma — Status.",...(b=(F=s.parameters)==null?void 0:F.docs)==null?void 0:b.description}}};const z=["Active","Finished","Error","Inactive","Matrix"];export{r as Active,i as Error,t as Finished,o as Inactive,s as Matrix,z as __namedExportsOrder,$ as default};
