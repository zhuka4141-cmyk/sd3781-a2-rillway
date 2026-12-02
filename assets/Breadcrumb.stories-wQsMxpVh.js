import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as F,expect as D}from"./index-DH-M5T-F.js";import{r as R}from"./index-kmstmYw1.js";import{a as V}from"./i18n-BX5gp-Y6.js";const o=R.forwardRef(function({size:s="md",noTrailingSlash:B=!1,items:d=[],label:N,className:w,children:I,...k},E){const q=V(),M=N??q.breadcrumb,A=["ds-breadcrumb",`ds-breadcrumb--${s}`,w].filter(Boolean).join(" ");return e.jsxs("nav",{ref:E,className:A,"data-testid":"ds-breadcrumb","aria-label":M,...k,children:[e.jsx("ol",{className:"ds-breadcrumb__list",children:d.map((a,c)=>{const m=c===d.length-1;return e.jsxs("li",{className:"ds-breadcrumb__item",children:[m?e.jsx("span",{className:"ds-breadcrumb__current","aria-current":"page",children:a.label}):a.href?e.jsx("a",{className:"ds-breadcrumb__link",href:a.href,children:a.label}):e.jsx("button",{type:"button",className:"ds-breadcrumb__link",onClick:a.onSelect,children:a.label}),!m||!B?e.jsx("span",{className:"ds-breadcrumb__sep","aria-hidden":!0,children:"/"}):null]},`${a.label}-${c}`)})}),I]})});o.__docgenInfo={description:`A trail of links showing where the current page sits in the site.

The last item is the **current page**, so it is not a link — it gets \`aria-current="page"\` and
stays as plain text. A link that leads to the page you are already on confuses people.
The separators are \`aria-hidden\`, so screen readers don't read out "slash".`,methods:[],displayName:"Breadcrumb",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},noTrailingSlash:{required:!1,tsType:{name:"boolean"},description:"Figma: NoTrailingSlash",defaultValue:{value:"false",computed:!1}},items:{required:!1,tsType:{name:"Array",elements:[{name:"BreadcrumbItem"}],raw:"BreadcrumbItem[]"},description:"",defaultValue:{value:"[]",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const O={title:"Components/Breadcrumb",component:o,tags:["autodocs"],parameters:{layout:"centered"},args:{items:[{label:"Design system",href:"#"},{label:"Tokens",href:"#"},{label:"Semantic"}],size:"md",noTrailingSlash:!1},argTypes:{size:{control:"inline-radio",options:["sm","md"]},noTrailingSlash:{control:"boolean"}}},t={args:{size:"sm"},play:async({canvasElement:n})=>{const s=F(n);await D(s.getByTestId("ds-breadcrumb")).toBeInTheDocument()}},i={args:{size:"md"}},l={args:{noTrailingSlash:!0}},r={parameters:{controls:{disable:!0}},render:n=>e.jsx("div",{style:{display:"grid",gap:16},children:["sm","md"].map(s=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(o,{...n,size:s})},s))})};var p,u,b;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-breadcrumb")).toBeInTheDocument();
  }
}`,...(b=(u=t.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};var g,h,f;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(f=(h=i.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var y,x,T;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    noTrailingSlash: true
  }
}`,...(T=(x=l.parameters)==null?void 0:x.docs)==null?void 0:T.source}}};var v,S,_,j,z;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
          <Breadcrumb {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(_=(S=r.parameters)==null?void 0:S.docs)==null?void 0:_.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(z=(j=r.parameters)==null?void 0:j.docs)==null?void 0:z.description}}};const G=["Sm","Md","NoTrailingSlash","Matrix"];export{r as Matrix,i as Md,l as NoTrailingSlash,t as Sm,G as __namedExportsOrder,O as default};
