import{j as o}from"./jsx-runtime-D_zvdyIk.js";import{within as Y,expect as Z}from"./index-DH-M5T-F.js";import{r as f}from"./index-kmstmYw1.js";import{a as ee}from"./i18n-BX5gp-Y6.js";const h=f.forwardRef(function({size:n="md",items:a=[],value:y,defaultValue:N,onValueChange:g,label:O,className:F,children:H,...K},U){var b;const P=ee(),W=O??P.viewSwitch,$=((b=a.find(e=>!e.disabled))==null?void 0:b.id)??"",[G,J]=f.useState(N??$),Q=y??G,w=f.useRef([]),v=e=>{y===void 0&&J(e),g==null||g(e)},V=(e,d)=>{var S;const t=a.map((T,l)=>l).filter(T=>{var l;return!((l=a[T])!=null&&l.disabled)});if(!t.length)return;const r=t.indexOf(d);let s;if(e.key==="ArrowRight"||e.key==="ArrowDown"?s=t[(r+1)%t.length]:e.key==="ArrowLeft"||e.key==="ArrowUp"?s=t[(r-1+t.length)%t.length]:e.key==="Home"?s=t[0]:e.key==="End"&&(s=t[t.length-1]),s===void 0)return;e.preventDefault();const x=a[s];x&&(v(x.id),(S=w.current[s])==null||S.focus())},X=["ds-contentswitcher",`ds-contentswitcher--${n}`,F].filter(Boolean).join(" ");return o.jsxs("div",{ref:U,className:X,"data-testid":"ds-contentswitcher",role:"radiogroup","aria-label":W,...K,children:[a.map((e,d)=>{const t=e.id===Q;return o.jsx("button",{type:"button",role:"radio",ref:r=>{w.current[d]=r},className:"ds-contentswitcher__option","aria-checked":t,tabIndex:t?0:-1,disabled:e.disabled,onClick:()=>v(e.id),onKeyDown:r=>V(r,d),children:e.label},e.id)}),H]})});h.__docgenInfo={description:`A row of options that switches the content shown in one place.

Unlike Tabs, it does not hold the panels itself — it is a **selection tool** that changes what is shown in the same spot.
That is why \`role="radiogroup"\` is the right fit. With tablist, screen readers would go looking for panels.`,methods:[],displayName:"ContentSwitcher",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},items:{required:!1,tsType:{name:"Array",elements:[{name:"ContentSwitcherOption"}],raw:"ContentSwitcherOption[]"},description:"",defaultValue:{value:"[]",computed:!1}},value:{required:!1,tsType:{name:"string"},description:""},defaultValue:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},label:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const ae={title:"Components/ContentSwitcher",component:h,tags:["autodocs"],parameters:{layout:"centered"},args:{items:[{id:"tokens",label:"Tokens"},{id:"components",label:"Components"},{id:"policy",label:"Policy"}],size:"md"},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]}}},p={args:{size:"sm"},play:async({canvasElement:c})=>{const n=Y(c);await Z(n.getByTestId("ds-contentswitcher")).toBeInTheDocument()}},m={args:{size:"md"}},u={args:{size:"lg"}},i={parameters:{controls:{disable:!0}},render:c=>o.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(n=>o.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:o.jsx(h,{...c,size:n})},n))})};var z,k,I;p.parameters={...p.parameters,docs:{...(z=p.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-contentswitcher")).toBeInTheDocument();
  }
}`,...(I=(k=p.parameters)==null?void 0:k.docs)==null?void 0:I.source}}};var j,q,A;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(A=(q=m.parameters)==null?void 0:q.docs)==null?void 0:A.source}}};var C,E,_;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(_=(E=u.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};var D,B,M,R,L;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
          <ContentSwitcher {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(M=(B=i.parameters)==null?void 0:B.docs)==null?void 0:M.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(L=(R=i.parameters)==null?void 0:R.docs)==null?void 0:L.description}}};const ie=["Sm","Md","Lg","Matrix"];export{u as Lg,i as Matrix,m as Md,p as Sm,ie as __namedExportsOrder,ae as default};
