import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{within as X,expect as Y}from"./index-DH-M5T-F.js";import{r as u}from"./index-kmstmYw1.js";const b=u.forwardRef(function({size:t="md",align:l="end",disabled:v=!1,items:x=[],single:H=!1,defaultOpen:L=[],className:R,children:O,...C},K){const w=u.useId(),[P,U]=u.useState(L),_=u.useRef([]),G=e=>{U(r=>r.includes(e)?r.filter(a=>a!==e):H?[e]:[...r,e])},J=(e,r)=>{var i;const a=x.map((o,p)=>p).filter(o=>{var p;return!((p=x[o])!=null&&p.disabled)&&!v});if(!a.length)return;const m=a.indexOf(r);let n;e.key==="ArrowDown"?n=a[(m+1)%a.length]:e.key==="ArrowUp"?n=a[(m-1+a.length)%a.length]:e.key==="Home"?n=a[0]:e.key==="End"&&(n=a[a.length-1]),n!==void 0&&(e.preventDefault(),(i=_.current[n])==null||i.focus())},Q=["ds-accordion",`ds-accordion--${t}`,`ds-accordion--${l}`,R].filter(Boolean).join(" ");return s.jsxs("div",{ref:K,className:Q,"data-testid":"ds-accordion","aria-disabled":v||void 0,...C,children:[x.map((e,r)=>{const a=P.includes(e.id),m=v||e.disabled,n=`${w}-h-${e.id}`,i=`${w}-p-${e.id}`;return s.jsxs("div",{className:"ds-accordion__item",children:[s.jsx("h3",{className:"ds-accordion__heading",children:s.jsxs("button",{type:"button",id:n,ref:o=>{_.current[r]=o},className:"ds-accordion__trigger","aria-expanded":a,"aria-controls":i,disabled:m,onClick:()=>G(e.id),onKeyDown:o=>J(o,r),children:[s.jsx("span",{className:"ds-accordion__title",children:e.title}),s.jsx("svg",{className:"ds-accordion__chevron",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":!0,focusable:"false",children:s.jsx("path",{d:"M4 6l4 4 4-4",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})]})}),s.jsx("div",{id:i,role:"region","aria-labelledby":n,className:"ds-accordion__panel",hidden:!a,children:s.jsx("div",{className:"ds-accordion__content",children:e.content})})]},e.id)}),O]})});b.__docgenInfo={description:"A stack of titled sections that open and close.\n\nFollows the WAI-ARIA accordion pattern. Each title is a **button**, so Enter and Space just work;\nonly moving between titles is added on top (↑↓ Home End).\n`aria-expanded` and `aria-controls` tie each title to its panel.",methods:[],displayName:"Accordion",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},align:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"Figma: Align — whether the expand marker goes before or after the title.",defaultValue:{value:'"end"',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Figma: Disabled — turns off the whole accordion. To turn off just one item, use item.disabled.",defaultValue:{value:"false",computed:!1}},items:{required:!1,tsType:{name:"Array",elements:[{name:"AccordionItem"}],raw:"AccordionItem[]"},description:"",defaultValue:{value:"[]",computed:!1}},single:{required:!1,tsType:{name:"boolean"},description:"Whether only one item can be open at a time. By default, several can be open at once.",defaultValue:{value:"false",computed:!1}},defaultOpen:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"",defaultValue:{value:"[]",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const se={title:"Components/Accordion",component:b,tags:["autodocs"],parameters:{layout:"centered"},args:{items:[{id:"a",title:"What are the three tiers?",content:"Hexcode → Primitive → Semantic. Developers use Semantic only."},{id:"b",title:"When a tier is missing",content:"Whatever exists is used; missing tiers are generated."},{id:"c",title:"How are guesses marked?",content:"Every value carries its source, confidence and reason.",disabled:!0}],size:"md",align:"start",disabled:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},align:{control:"inline-radio",options:["start","end"]},disabled:{control:"boolean"}}},g={args:{size:"sm"},play:async({canvasElement:c})=>{const t=X(c);await Y(t.getByTestId("ds-accordion")).toBeInTheDocument()}},f={args:{size:"md"}},h={args:{size:"lg"}},y={args:{disabled:!0}},d={parameters:{controls:{disable:!0}},render:c=>s.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(t=>s.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["start","end"].map(l=>s.jsx(b,{...c,size:t,align:l},l))},t))})};var j,A,k;g.parameters={...g.parameters,docs:{...(j=g.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-accordion")).toBeInTheDocument();
  }
}`,...(k=(A=g.parameters)==null?void 0:A.docs)==null?void 0:k.source}}};var z,I,T;f.parameters={...f.parameters,docs:{...(z=f.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(T=(I=f.parameters)==null?void 0:I.docs)==null?void 0:T.source}}};var S,E,D;h.parameters={...h.parameters,docs:{...(S=h.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(D=(E=h.parameters)==null?void 0:E.docs)==null?void 0:D.source}}};var N,q,B;y.parameters={...y.parameters,docs:{...(N=y.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(B=(q=y.parameters)==null?void 0:q.docs)==null?void 0:B.source}}};var F,M,V,W,$;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
          {(["start", "end"] as const).map(align => <Accordion key={align} {...args} size={size} align={align} />)}\r
        </div>)}\r
    </div>
}`,...(V=(M=d.parameters)==null?void 0:M.docs)==null?void 0:V.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size × Align.",...($=(W=d.parameters)==null?void 0:W.docs)==null?void 0:$.description}}};const ne=["Sm","Md","Lg","Disabled","Matrix"];export{y as Disabled,h as Lg,d as Matrix,f as Md,g as Sm,ne as __namedExportsOrder,se as default};
