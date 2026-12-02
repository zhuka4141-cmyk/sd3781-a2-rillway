import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as D,expect as W}from"./index-DH-M5T-F.js";import{r as b}from"./index-kmstmYw1.js";import{a as C}from"./i18n-BX5gp-Y6.js";const p=b.forwardRef(function({size:a="md",status:s="active",indeterminate:r=!1,label:o,helperText:c,value:F=0,max:u=100,hideValue:g=!1,className:V,children:P,...$},R){const v=C(),f=b.useId(),m=u===0?0:Math.min(100,Math.max(0,F/u*100)),h=`${f}-label`,y=`${f}-help`,A=["ds-progressbar",`ds-progressbar--${a}`,`ds-progressbar--${s}`,r&&"ds-progressbar--indeterminate",V].filter(Boolean).join(" ");return e.jsxs("div",{ref:R,className:A,"data-testid":"ds-progressbar",...$,children:[o||!g?e.jsxs("div",{className:"ds-progressbar__head",children:[o?e.jsx("span",{id:h,className:"ds-progressbar__label",children:o}):e.jsx("span",{}),!g&&!r?e.jsxs("span",{className:"ds-progressbar__value",children:[Math.round(m),"%"]}):null]}):null,e.jsx("div",{className:"ds-progressbar__track",role:"progressbar","aria-labelledby":o?h:void 0,"aria-describedby":c?y:void 0,"aria-valuenow":r?void 0:Math.round(m),"aria-valuemin":r?void 0:0,"aria-valuemax":r?void 0:100,children:e.jsx("div",{className:"ds-progressbar__fill",style:{width:r?void 0:`${m}%`}})}),c||s!=="active"?e.jsx("span",{id:y,className:"ds-progressbar__help",children:c??(s==="finished"?v.done:s==="error"?v.failed:"")}):null,P]})});p.__docgenInfo={description:'A bar that shows how far a task has progressed.\n\n`role="progressbar"` + `aria-valuenow/min/max`. **When indeterminate, valuenow must be left out** —\nif the value is unknown and you put 0, screen readers wrongly read "0%".\nFinished and failed are not shown by color alone; they are also written as text.',methods:[],displayName:"ProgressBar",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},status:{required:!1,tsType:{name:"union",raw:'"active" | "finished" | "error"',elements:[{name:"literal",value:'"active"'},{name:"literal",value:'"finished"'},{name:"literal",value:'"error"'}]},description:"Figma: Status",defaultValue:{value:'"active"',computed:!1}},indeterminate:{required:!1,tsType:{name:"boolean"},description:"Figma: Indeterminate — for a task whose end is unknown.",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"0",computed:!1}},max:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"100",computed:!1}},hideValue:{required:!1,tsType:{name:"boolean"},description:"Whether to hide the percentage shown next to the label.",defaultValue:{value:"false",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const J={title:"Components/ProgressBar",component:p,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Token resolution",value:68,size:"md",indeterminate:!1,status:"active"},argTypes:{size:{control:"inline-radio",options:["sm","md"]},indeterminate:{control:"boolean"},status:{control:"inline-radio",options:["active","finished","error"]}}},i={args:{size:"sm"},play:async({canvasElement:n})=>{const a=D(n);await W(a.getByTestId("ds-progressbar")).toBeInTheDocument()}},d={args:{size:"md"}},l={args:{indeterminate:!0}},t={parameters:{controls:{disable:!0}},render:n=>e.jsx("div",{style:{display:"grid",gap:16},children:["sm","md"].map(a=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["active","finished","error"].map(s=>e.jsx(p,{...n,size:a,status:s},s))},a))})};var x,w,T;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-progressbar")).toBeInTheDocument();
  }
}`,...(T=(w=i.parameters)==null?void 0:w.docs)==null?void 0:T.source}}};var _,j,I;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(I=(j=d.parameters)==null?void 0:j.docs)==null?void 0:I.source}}};var z,B,S;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    indeterminate: true
  }
}`,...(S=(B=l.parameters)==null?void 0:B.docs)==null?void 0:S.source}}};var q,M,N,k,E;t.parameters={...t.parameters,docs:{...(q=t.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
          {(["active", "finished", "error"] as const).map(status => <ProgressBar key={status} {...args} size={size} status={status} />)}\r
        </div>)}\r
    </div>
}`,...(N=(M=t.parameters)==null?void 0:M.docs)==null?void 0:N.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size × Status.",...(E=(k=t.parameters)==null?void 0:k.docs)==null?void 0:E.description}}};const K=["Sm","Md","Indeterminate","Matrix"];export{l as Indeterminate,t as Matrix,d as Md,i as Sm,K as __namedExportsOrder,J as default};
