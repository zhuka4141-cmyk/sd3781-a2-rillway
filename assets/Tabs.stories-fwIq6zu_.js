import{j as n}from"./jsx-runtime-D_zvdyIk.js";import{within as X,expect as Y}from"./index-DH-M5T-F.js";import{r as b}from"./index-kmstmYw1.js";import{a as Z}from"./i18n-BX5gp-Y6.js";const h=b.forwardRef(function({variant:s="line",size:d="md",orientation:c="horizontal",items:r=[],defaultTab:S,onTabChange:y,label:V,className:B,children:K,...L},M){var T;const C=Z(),G=V??C.tabs,p=b.useId(),H=((T=r.find(e=>!e.disabled))==null?void 0:T.id)??"",[g,U]=b.useState(S??H),w=b.useRef([]),x=e=>{U(e),y==null||y(e)},W=(e,m)=>{var I;const a=r.map((k,u)=>u).filter(k=>{var u;return!((u=r[k])!=null&&u.disabled)});if(!a.length)return;const i=a.indexOf(m),J=c==="vertical"?"ArrowUp":"ArrowLeft",Q=c==="vertical"?"ArrowDown":"ArrowRight";let t;if(e.key===Q?t=a[(i+1)%a.length]:e.key===J?t=a[(i-1+a.length)%a.length]:e.key==="Home"?t=a[0]:e.key==="End"&&(t=a[a.length-1]),t===void 0)return;e.preventDefault();const z=r[t];z&&(x(z.id),(I=w.current[t])==null||I.focus())},P=["ds-tabs",`ds-tabs--${s}`,`ds-tabs--${d}`,`ds-tabs--${c}`,B].filter(Boolean).join(" ");return n.jsxs("div",{ref:M,className:P,"data-testid":"ds-tabs",...L,children:[n.jsx("div",{role:"tablist","aria-label":G,"aria-orientation":c,className:"ds-tabs__list",children:r.map((e,m)=>{const a=e.id===g;return n.jsx("button",{type:"button",role:"tab",id:`${p}-t-${e.id}`,ref:i=>{w.current[m]=i},className:"ds-tabs__tab","aria-selected":a,"aria-controls":`${p}-p-${e.id}`,tabIndex:a?0:-1,disabled:e.disabled,onClick:()=>x(e.id),onKeyDown:i=>W(i,m),children:e.label},e.id)})}),r.map(e=>n.jsx("div",{role:"tabpanel",id:`${p}-p-${e.id}`,"aria-labelledby":`${p}-t-${e.id}`,className:"ds-tabs__panel",hidden:e.id!==g,tabIndex:0,children:e.content},e.id)),K]})});h.__docgenInfo={description:`A row of tabs that switches between panels of content.

Follows the WAI-ARIA tabs pattern and uses a **roving tabindex**: one press of the Tab key moves
into the whole tab list, and inside it the arrow keys move between tabs. With 10 tabs, nobody has to press Tab 10 times.
The arrow direction follows orientation (←→ when horizontal, ↑↓ when vertical).`,methods:[],displayName:"Tabs",props:{variant:{required:!1,tsType:{name:"union",raw:'"line" | "contained"',elements:[{name:"literal",value:'"line"'},{name:"literal",value:'"contained"'}]},description:"Figma: Variant",defaultValue:{value:'"line"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},orientation:{required:!1,tsType:{name:"union",raw:'"horizontal" | "vertical"',elements:[{name:"literal",value:'"horizontal"'},{name:"literal",value:'"vertical"'}]},description:"Figma: Orientation",defaultValue:{value:'"horizontal"',computed:!1}},items:{required:!1,tsType:{name:"Array",elements:[{name:"TabItem"}],raw:"TabItem[]"},description:"",defaultValue:{value:"[]",computed:!1}},defaultTab:{required:!1,tsType:{name:"string"},description:""},onTabChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:"Called with the tab's id when the selected tab changes. It isn't named onChange because that name belongs to the native DOM event."},label:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const se={title:"Components/Tabs",component:h,tags:["autodocs"],parameters:{layout:"centered"},args:{items:[{id:"overview",label:"Overview",content:"One panel per tab. Use the arrow keys to move between tabs."},{id:"tokens",label:"Tokens",content:"References semantic tokens only."},{id:"policy",label:"Policy",content:"Guards G1–G16 check this."}],variant:"line",size:"md",orientation:"horizontal"},argTypes:{variant:{control:"inline-radio",options:["line","contained"]},size:{control:"inline-radio",options:["sm","md"]},orientation:{control:"inline-radio",options:["horizontal","vertical"]}}},v={args:{variant:"line"},play:async({canvasElement:l})=>{const s=X(l);await Y(s.getByTestId("ds-tabs")).toBeInTheDocument()}},f={args:{variant:"contained"}},o={parameters:{controls:{disable:!0}},render:l=>n.jsx("div",{style:{display:"grid",gap:16},children:["line","contained"].map(s=>n.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["sm","md"].map(d=>n.jsx(h,{...l,variant:s,size:d},d))},s))})};var A,_,$;v.parameters={...v.parameters,docs:{...(A=v.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    variant: "line"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
  }
}`,...($=(_=v.parameters)==null?void 0:_.docs)==null?void 0:$.source}}};var j,q,D;f.parameters={...f.parameters,docs:{...(j=f.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    variant: "contained"
  }
}`,...(D=(q=f.parameters)==null?void 0:q.docs)==null?void 0:D.source}}};var E,R,F,N,O;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["line", "contained"] as const).map(variant => <div key={variant} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["sm", "md"] as const).map(size => <Tabs key={size} {...args} variant={variant} size={size} />)}\r
        </div>)}\r
    </div>
}`,...(F=(R=o.parameters)==null?void 0:R.docs)==null?void 0:F.source},description:{story:"Every Figma variant side by side, to compare with Figma — Variant × Size.",...(O=(N=o.parameters)==null?void 0:N.docs)==null?void 0:O.description}}};const re=["Line","Contained","Matrix"];export{f as Contained,v as Line,o as Matrix,re as __namedExportsOrder,se as default};
