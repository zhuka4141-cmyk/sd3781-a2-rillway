import{j as t}from"./jsx-runtime-D_zvdyIk.js";import{within as A,expect as C}from"./index-DH-M5T-F.js";import{r as y}from"./index-kmstmYw1.js";import{a as H}from"./i18n-BX5gp-Y6.js";function O(o,e,n){if(e<=n*2+5)return Array.from({length:e},(r,g)=>g+1);const s=[1],c=Math.max(2,o-n),l=Math.min(e-1,o+n);c>2&&s.push("gap");for(let r=c;r<=l;r+=1)s.push(r);return l<e-1&&s.push("gap"),s.push(e),s}const v=y.forwardRef(function({variant:e="default",size:n="md",page:s,defaultPage:c=1,pageCount:l=1,onPageChange:r,siblings:g=1,label:S,className:V,...k},E){const p=H(),M=S??p.pagination,P=["ds-pagination",`ds-pagination--${e}`,`ds-pagination--${n}`,V].filter(Boolean).join(" "),[B,D]=y.useState(c),i=s??B,f=a=>{a<1||a>l||a===i||(s===void 0&&D(a),r==null||r(a))},F=e==="compact"?[]:O(i,l,g);return t.jsxs("nav",{ref:E,className:P,"data-testid":"ds-pagination","aria-label":M,...k,children:[t.jsx("button",{type:"button",className:"ds-pagination__step",onClick:()=>f(i-1),disabled:i<=1,"aria-label":p.prevPage,children:"‹"}),e==="compact"?t.jsxs("span",{className:"ds-pagination__status",children:[i," / ",l]}):t.jsx("ul",{className:"ds-pagination__list",children:F.map((a,$)=>a==="gap"?t.jsx("li",{className:"ds-pagination__gap","aria-hidden":!0,children:"…"},`gap-${$}`):t.jsx("li",{children:t.jsx("button",{type:"button",className:"ds-pagination__page",onClick:()=>f(a),"aria-current":a===i?"page":void 0,"aria-label":p.pageN(a),children:a})},a))}),t.jsx("button",{type:"button",className:"ds-pagination__step",onClick:()=>f(i+1),disabled:i>=l,"aria-label":p.nextPage,children:"›"})]})});v.__docgenInfo={description:'Controls for moving between pages.\n\n`nav` + `aria-label` give the area a name, and the current page gets `aria-current="page"`.\nThe ellipsis is an `aria-hidden` mark, not a button, so it is not in the Tab order.',methods:[],displayName:"Pagination",props:{variant:{required:!1,tsType:{name:"union",raw:'"default" | "compact"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"compact"'}]},description:"Figma: Variant",defaultValue:{value:'"default"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},page:{required:!1,tsType:{name:"number"},description:"The current page, counting from 1 (controlled). If you pass it, you must update it yourself in `onPageChange`."},defaultPage:{required:!1,tsType:{name:"number"},description:"The page shown first (uncontrolled).",defaultValue:{value:"1",computed:!1}},pageCount:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},onPageChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(page: number) => void",signature:{arguments:[{type:{name:"number"},name:"page"}],return:{name:"void"}}},description:"Called with the new page number. (It is not named `onChange` because that is already a native DOM event.)"},siblings:{required:!1,tsType:{name:"number"},description:"How many page numbers to show on each side of the current page.",defaultValue:{value:"1",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""}},composes:["HTMLAttributes"]};const K={title:"Components/Pagination",component:v,tags:["autodocs"],parameters:{layout:"centered"},args:{pageCount:12,defaultPage:3,variant:"default",size:"md"},argTypes:{variant:{control:"inline-radio",options:["default","compact"]},size:{control:"inline-radio",options:["sm","md","lg"]}}},m={args:{variant:"default"},play:async({canvasElement:o})=>{const e=A(o);await C(e.getByTestId("ds-pagination")).toBeInTheDocument()}},u={args:{variant:"compact"}},d={parameters:{controls:{disable:!0}},render:o=>t.jsx("div",{style:{display:"grid",gap:16},children:["default","compact"].map(e=>t.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["sm","md","lg"].map(n=>t.jsx(v,{...o,variant:e,size:n},n))},e))})};var h,b,x;m.parameters={...m.parameters,docs:{...(h=m.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    variant: "default"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-pagination")).toBeInTheDocument();
  }
}`,...(x=(b=m.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var T,_,w;u.parameters={...u.parameters,docs:{...(T=u.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    variant: "compact"
  }
}`,...(w=(_=u.parameters)==null?void 0:_.docs)==null?void 0:w.source}}};var j,I,N,q,z;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["default", "compact"] as const).map(variant => <div key={variant} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["sm", "md", "lg"] as const).map(size => <Pagination key={size} {...args} variant={variant} size={size} />)}\r
        </div>)}\r
    </div>
}`,...(N=(I=d.parameters)==null?void 0:I.docs)==null?void 0:N.source},description:{story:"Every Figma variant side by side, to compare with Figma — Variant × Size.",...(z=(q=d.parameters)==null?void 0:q.docs)==null?void 0:z.description}}};const Q=["Default","Compact","Matrix"];export{u as Compact,m as Default,d as Matrix,Q as __namedExportsOrder,K as default};
