import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as B,expect as V}from"./index-DH-M5T-F.js";import{r as A}from"./index-kmstmYw1.js";import{a as C}from"./i18n-BX5gp-Y6.js";const m=A.forwardRef(function({orientation:s="horizontal",size:o="md",steps:I=[],current:u=0,interactive:N=!1,onStepChange:p,label:P,className:k,children:q,...S},E){const a=C(),F=P??a.progressSteps,M=["ds-progressindicator",`ds-progressindicator--${s}`,`ds-progressindicator--${o}`,k].filter(Boolean).join(" ");return e.jsxs("nav",{ref:E,className:M,"data-testid":"ds-progressindicator","aria-label":F,...S,children:[e.jsx("ol",{className:"ds-progressindicator__list",children:I.map((r,d)=>{const t=r.error?"error":d<u?"complete":d===u?"current":"incomplete",R=r.error?"!":t==="complete"?"✓":String(d+1),g=e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ds-progressindicator__mark","aria-hidden":!0,children:R}),e.jsxs("span",{className:"ds-progressindicator__text",children:[e.jsx("span",{className:"ds-progressindicator__label",children:r.label}),r.description?e.jsx("span",{className:"ds-progressindicator__desc",children:r.description}):null]}),e.jsx("span",{className:"ds-progressindicator__sr",children:r.error?a.stepError:t==="complete"?a.stepDone:t==="current"?a.stepCurrent:a.stepPending})]});return e.jsx("li",{className:"ds-progressindicator__step","data-state":t,"aria-current":t==="current"?"step":void 0,children:N&&!r.disabled?e.jsx("button",{type:"button",className:"ds-progressindicator__button",onClick:()=>p==null?void 0:p(d),children:g}):e.jsx("span",{className:"ds-progressindicator__button",children:g})},r.id)})}),q]})});m.__docgenInfo={description:`A step-by-step progress tracker.

The current step gets \`aria-current="step"\`. Complete / current / upcoming are not told apart **by color alone**;
a symbol (✓ · ! · number) is shown too — color-blind users also need to see how far they have come.`,methods:[],displayName:"ProgressIndicator",props:{orientation:{required:!1,tsType:{name:"union",raw:'"horizontal" | "vertical"',elements:[{name:"literal",value:'"horizontal"'},{name:"literal",value:'"vertical"'}]},description:"Figma: Orientation",defaultValue:{value:'"horizontal"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},steps:{required:!1,tsType:{name:"Array",elements:[{name:"ProgressStep"}],raw:"ProgressStep[]"},description:"",defaultValue:{value:"[]",computed:!1}},current:{required:!1,tsType:{name:"number"},description:"The current step, counting from 0.",defaultValue:{value:"0",computed:!1}},interactive:{required:!1,tsType:{name:"boolean"},description:"Whether users can click a step to go to it. Turn it off if the flow cannot go back.",defaultValue:{value:"false",computed:!1}},onStepChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(index: number) => void",signature:{arguments:[{type:{name:"number"},name:"index"}],return:{name:"void"}}},description:""},label:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const H={title:"Components/ProgressIndicator",component:m,tags:["autodocs"],parameters:{layout:"centered"},args:{current:1,steps:[{id:"read",label:"Read Figma",description:"Collected via MCP"},{id:"resolve",label:"Resolve three tiers",description:"L2a — semantic inferred"},{id:"review",label:"Review",description:"35 inferred"},{id:"apply",label:"Apply"}],size:"md",orientation:"horizontal"},argTypes:{size:{control:"inline-radio",options:["sm","md"]},orientation:{control:"inline-radio",options:["horizontal","vertical"]}}},l={args:{size:"sm"},play:async({canvasElement:i})=>{const s=B(i);await V(s.getByTestId("ds-progressindicator")).toBeInTheDocument()}},c={args:{size:"md"}},n={parameters:{controls:{disable:!0}},render:i=>e.jsx("div",{style:{display:"grid",gap:16},children:["sm","md"].map(s=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["horizontal","vertical"].map(o=>e.jsx(m,{...i,size:s,orientation:o},o))},s))})};var f,y,v;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-progressindicator")).toBeInTheDocument();
  }
}`,...(v=(y=l.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var h,x,b;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(b=(x=c.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var _,z,T,j,w;n.parameters={...n.parameters,docs:{...(_=n.parameters)==null?void 0:_.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["sm", "md"] as const).map(size => <div key={size} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["horizontal", "vertical"] as const).map(orientation => <ProgressIndicator key={orientation} {...args} size={size} orientation={orientation} />)}\r
        </div>)}\r
    </div>
}`,...(T=(z=n.parameters)==null?void 0:z.docs)==null?void 0:T.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size × Orientation.",...(w=(j=n.parameters)==null?void 0:j.docs)==null?void 0:w.description}}};const W=["Sm","Md","Matrix"];export{n as Matrix,c as Md,l as Sm,W as __namedExportsOrder,H as default};
