import{j as t}from"./jsx-runtime-D_zvdyIk.js";import{within as ce,expect as pe}from"./index-DH-M5T-F.js";import{r as l}from"./index-kmstmYw1.js";import{a as ue}from"./i18n-BX5gp-Y6.js";function J(c,i){for(const o of c){if(o.id===i)return o;const f=o.children?J(o.children,i):void 0;if(f)return f}}const I=l.forwardRef(function({size:i="md",multiselect:o=!1,hideLabel:f=!1,nodes:h=[],label:Q,defaultExpanded:X=[],onNodeSelect:T,className:Y,children:Z,...ee},se){var z;const ae=ue(),re=Q??ae.tree,ne=l.useId(),[v,te]=l.useState(X),[g,ie]=l.useState([]),[de,_]=l.useState(((z=h[0])==null?void 0:z.id)??""),j=l.useRef({}),d=l.useMemo(()=>{const e=[],s=(r,n,a)=>{var A;for(const u of r){const D=!!((A=u.children)!=null&&A.length);e.push({node:u,depth:n,parentId:a,hasChildren:D}),D&&v.includes(u.id)&&s(u.children??[],n+1,u.id)}};return s(h,0,null),e},[h,v]),p=e=>{var s;_(e),(s=j.current[e])==null||s.focus()},k=(e,s)=>{te(r=>s?[...new Set([...r,e])]:r.filter(n=>n!==e))},S=e=>{var r;if((r=J(h,e))!=null&&r.disabled)return;const s=o?g.includes(e)?g.filter(n=>n!==e):[...g,e]:[e];ie(s),T==null||T(s)},oe=(e,s)=>{const r=d.findIndex(a=>a.node.id===s.node.id),n=v.includes(s.node.id);if(e.key==="ArrowDown"){e.preventDefault();const a=d[r+1];a&&p(a.node.id)}else if(e.key==="ArrowUp"){e.preventDefault();const a=d[r-1];a&&p(a.node.id)}else if(e.key==="ArrowRight"){if(e.preventDefault(),s.hasChildren&&!n)k(s.node.id,!0);else if(s.hasChildren){const a=d[r+1];a&&p(a.node.id)}}else if(e.key==="ArrowLeft")e.preventDefault(),s.hasChildren&&n?k(s.node.id,!1):s.parentId&&p(s.parentId);else if(e.key==="Home"){e.preventDefault();const a=d[0];a&&p(a.node.id)}else if(e.key==="End"){e.preventDefault();const a=d[d.length-1];a&&p(a.node.id)}else(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),S(s.node.id))},le=["ds-treeview",`ds-treeview--${i}`,Y].filter(Boolean).join(" "),L=`${ne}-label`;return t.jsxs("div",{ref:se,className:le,"data-testid":"ds-treeview",...ee,children:[t.jsx("span",{id:L,className:f?"ds-treeview__sr":"ds-treeview__label",children:re}),t.jsx("div",{role:"tree","aria-labelledby":L,"aria-multiselectable":o||void 0,className:"ds-treeview__tree",children:d.map(e=>{const s=v.includes(e.node.id),r=g.includes(e.node.id);return t.jsxs("div",{role:"treeitem",ref:n=>{j.current[e.node.id]=n},className:"ds-treeview__item","aria-level":e.depth+1,"aria-expanded":e.hasChildren?s:void 0,"aria-selected":r,"aria-disabled":e.node.disabled||void 0,tabIndex:e.node.id===de?0:-1,style:{paddingInlineStart:`calc(var(--spacing) * ${3+e.depth*4})`},onClick:()=>{_(e.node.id),e.hasChildren&&k(e.node.id,!s),S(e.node.id)},onKeyDown:n=>oe(n,e),children:[e.hasChildren?t.jsx("svg",{className:"ds-treeview__chevron",viewBox:"0 0 16 16",width:"12",height:"12","aria-hidden":!0,focusable:"false",children:t.jsx("path",{d:"M6 4l4 4-4 4",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})}):t.jsx("span",{className:"ds-treeview__spacer","aria-hidden":!0}),t.jsx("span",{className:"ds-treeview__text",children:e.node.label})]},e.node.id)})}),Z]})});I.__docgenInfo={description:`A list of items nested in folders that open and close.

WAI-ARIA tree pattern. The arrow keys mean something different than in a list.
  →  expands a collapsed branch; if it is already expanded, moves to its first child
  ←  collapses an expanded branch; if it is already collapsed, moves to its parent
  ↑↓ moves between visible items (children of collapsed branches are skipped)

One press of Tab moves into the whole tree (roving tabindex), and inside it the arrow keys move.`,methods:[],displayName:"TreeView",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},multiselect:{required:!1,tsType:{name:"boolean"},description:"Figma: Multiselect",defaultValue:{value:"false",computed:!1}},hideLabel:{required:!1,tsType:{name:"boolean"},description:"Figma: HideLabel",defaultValue:{value:"false",computed:!1}},nodes:{required:!1,tsType:{name:"Array",elements:[{name:"TreeNode"}],raw:"TreeNode[]"},description:"",defaultValue:{value:"[]",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},defaultExpanded:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"",defaultValue:{value:"[]",computed:!1}},onNodeSelect:{required:!1,tsType:{name:"signature",type:"function",raw:"(ids: string[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"string[]"},name:"ids"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const ge={title:"Components/TreeView",component:I,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Token tiers",defaultExpanded:["primitive"],nodes:[{id:"primitive",label:"Primitive (29)",children:[{id:"blue",label:"blue-50 … blue-900"},{id:"gray",label:"gray-50 … gray-900"}]},{id:"semantic",label:"Semantic (16)",children:[{id:"primary",label:"primary"}]},{id:"layout",label:"Layout (24)"}],size:"md",hideLabel:!1,multiselect:!1},argTypes:{size:{control:"inline-radio",options:["sm","md"]},hideLabel:{control:"boolean"},multiselect:{control:"boolean"}}},y={args:{size:"sm"},play:async({canvasElement:c})=>{const i=ce(c);await pe(i.getByTestId("ds-treeview")).toBeInTheDocument()}},b={args:{size:"md"}},w={args:{hideLabel:!0}},x={args:{multiselect:!0}},m={parameters:{controls:{disable:!0}},render:c=>t.jsx("div",{style:{display:"grid",gap:16},children:["sm","md"].map(i=>t.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:t.jsx(I,{...c,size:i})},i))})};var E,C,M;y.parameters={...y.parameters,docs:{...(E=y.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-treeview")).toBeInTheDocument();
  }
}`,...(M=(C=y.parameters)==null?void 0:C.docs)==null?void 0:M.source}}};var V,q,N;b.parameters={...b.parameters,docs:{...(V=b.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(N=(q=b.parameters)==null?void 0:q.docs)==null?void 0:N.source}}};var B,F,R;w.parameters={...w.parameters,docs:{...(B=w.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    hideLabel: true
  }
}`,...(R=(F=w.parameters)==null?void 0:F.docs)==null?void 0:R.source}}};var H,O,$;x.parameters={...x.parameters,docs:{...(H=x.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    multiselect: true
  }
}`,...($=(O=x.parameters)==null?void 0:O.docs)==null?void 0:$.source}}};var K,W,P,U,G;m.parameters={...m.parameters,docs:{...(K=m.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
          <TreeView {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(P=(W=m.parameters)==null?void 0:W.docs)==null?void 0:P.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(G=(U=m.parameters)==null?void 0:U.docs)==null?void 0:G.description}}};const ye=["Sm","Md","HideLabel","Multiselect","Matrix"];export{w as HideLabel,m as Matrix,b as Md,x as Multiselect,y as Sm,ye as __namedExportsOrder,ge as default};
