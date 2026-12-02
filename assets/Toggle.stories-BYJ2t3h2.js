import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as H,userEvent as P,expect as U,fn as W}from"./index-DH-M5T-F.js";import{r as g}from"./index-kmstmYw1.js";const m=g.forwardRef(function({size:s="md",checked:r,defaultChecked:E=!1,onCheckedChange:l,label:q,className:C,children:N,onClick:c,type:B="button",...A},F){const[M,R]=g.useState(E),n=r??M,p=q??N,O=u=>{c==null||c(u),!u.defaultPrevented&&(r===void 0&&R(!n),l==null||l(!n))},V=["ds-toggle",`ds-toggle--${s}`,n&&"ds-toggle--checked",C].filter(Boolean).join(" ");return e.jsxs("button",{ref:F,type:B,role:"switch","aria-checked":n,className:V,"data-testid":"ds-toggle",onClick:O,...A,children:[e.jsx("span",{className:"ds-toggle__track","aria-hidden":!0,children:e.jsx("span",{className:"ds-toggle__thumb"})}),p?e.jsx("span",{className:"ds-toggle__label",children:p}):null]})});m.__docgenInfo={description:"On/off switch.\n\nWAI-ARIA switch pattern — a `button[role=switch]` with `aria-checked`. The text sits inside the button, so it\nbecomes the accessible name, and clicking the text also switches it. Use it only for settings that apply right away (use Checkbox if a form must be submitted).",methods:[],displayName:"Toggle",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},checked:{required:!1,tsType:{name:"boolean"},description:"Figma: Checked — controlled. If you pass it, you must update it yourself in onCheckedChange."},defaultChecked:{required:!1,tsType:{name:"boolean"},description:"Starting state when uncontrolled.",defaultValue:{value:"false",computed:!1}},onCheckedChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(checked: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"checked"}],return:{name:"void"}}},description:""},label:{required:!1,tsType:{name:"string"},description:"Text next to the switch. If omitted, children is used. If both are missing, give it an aria-label."},children:{required:!1,tsType:{name:"ReactNode"},description:""},type:{defaultValue:{value:'"button"',computed:!1},required:!1}},composes:["Omit"]};const J={title:"Components/Toggle",component:m,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"AI descriptions",size:"md",onClick:W()},argTypes:{size:{control:"inline-radio",options:["sm","md"]},checked:{control:"boolean"},label:{control:"text"}}},o={args:{size:"sm"},play:async({args:a,canvasElement:s})=>{const r=H(s);await P.click(r.getByTestId("ds-toggle")),await U(a.onClick).toHaveBeenCalledTimes(1)}},i={args:{size:"md"}},d={args:{defaultChecked:!0}},t={parameters:{controls:{disable:!0}},render:a=>e.jsx("div",{style:{display:"grid",gap:16},children:["sm","md"].map(s=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(m,{...a,size:s})},s))})};var f,h,y;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-toggle"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...(y=(h=o.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var v,x,b;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(b=(x=i.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var w,T,k;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    defaultChecked: true
  }
}`,...(k=(T=d.parameters)==null?void 0:T.docs)==null?void 0:k.source}}};var z,I,j,S,_;t.parameters={...t.parameters,docs:{...(z=t.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
          <Toggle {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(j=(I=t.parameters)==null?void 0:I.docs)==null?void 0:j.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(_=(S=t.parameters)==null?void 0:S.docs)==null?void 0:_.description}}};const K=["Sm","Md","Checked","Matrix"];export{d as Checked,t as Matrix,i as Md,o as Sm,K as __namedExportsOrder,J as default};
