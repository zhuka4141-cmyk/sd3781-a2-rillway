import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{within as oe,expect as de}from"./index-DH-M5T-F.js";import{r as d}from"./index-kmstmYw1.js";import{a as ue}from"./i18n-BX5gp-Y6.js";function pe(t){if(t===void 0)return"";const s=["B","KB","MB","GB"];let r=t,n=0;for(;r>=1024&&n<s.length-1;)r/=1024,n+=1;return`${r.toFixed(n===0?0:1)}${s[n]}`}const w=d.forwardRef(function({size:s="md",variant:r="button",multiple:n=!1,disabled:v=!1,label:K,helperText:y,accept:W,files:b,defaultFiles:J=[],onFilesAdd:x,onFileRemove:_,className:Q,children:X,...Y},Z){const i=ue(),P=K??i.chooseFile,j=d.useId(),[ee,T]=d.useState(!1),ae=d.useRef(null),[se,F]=d.useState(J),l=b??se,A=e=>{if(!(e!=null&&e.length))return;const p=Array.from(e);if(b===void 0){const c=p.map((o,le)=>({id:`${Date.now()}-${le}-${o.name}`,name:o.name,size:o.size,status:"done"}));F(o=>n?[...o,...c]:c)}x==null||x(p)},re=e=>{b===void 0&&F(p=>p.filter(c=>c.id!==e)),_==null||_(e)},te=e=>{A(e.target.files),e.target.value=""},ne=e=>{e.preventDefault(),T(!1),!v&&A(e.dataTransfer.files)},D=`${j}-help`,ie=["ds-fileuploader",`ds-fileuploader--${s}`,`ds-fileuploader--${r}`,ee&&"ds-fileuploader--dragging",Q].filter(Boolean).join(" "),z=a.jsxs(a.Fragment,{children:[a.jsx("input",{id:`${j}-input`,ref:ae,type:"file",className:"ds-fileuploader__input",multiple:n,accept:W,disabled:v,"aria-describedby":y?D:void 0,onChange:te}),a.jsx("label",{className:"ds-fileuploader__button",htmlFor:`${j}-input`,children:P})]});return a.jsxs("div",{ref:Z,className:ie,"data-testid":"ds-fileuploader",...Y,children:[r==="dropArea"?a.jsxs("div",{className:"ds-fileuploader__drop",onDragOver:e=>{e.preventDefault(),v||T(!0)},onDragLeave:()=>T(!1),onDrop:ne,children:[a.jsx("p",{className:"ds-fileuploader__hint",children:i.dropHint}),z]}):z,y?a.jsx("span",{id:D,className:"ds-fileuploader__help",children:y}):null,l.length?a.jsx("ul",{className:"ds-fileuploader__list",children:l.map(e=>a.jsxs("li",{className:"ds-fileuploader__file","data-status":e.status??"done",children:[a.jsx("span",{className:"ds-fileuploader__name",children:e.name}),e.size!==void 0?a.jsx("span",{className:"ds-fileuploader__size",children:pe(e.size)}):null,a.jsx("span",{className:"ds-fileuploader__status",children:e.status==="uploading"?i.uploading:e.status==="error"?e.message??i.failed:i.done}),a.jsx("button",{type:"button",className:"ds-fileuploader__remove",onClick:()=>re(e.id),"aria-label":i.remove(e.name),children:a.jsx("svg",{viewBox:"0 0 16 16",width:"14",height:"14","aria-hidden":!0,focusable:"false",children:a.jsx("path",{d:"M4 4l8 8M12 4l-8 8",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round"})})})]},e.id))}):null,a.jsx("span",{className:"ds-fileuploader__sr",role:"status","aria-live":"polite",children:l.length?i.fileSummary(l.length,l.filter(e=>e.status==="error").length):""}),X]})});w.__docgenInfo={description:"A control for choosing and uploading files.\n\n**A drop area on its own is not enough.** Dragging only works with a mouse, so keyboard users could not add files.\nThat is why the dropArea variant also has a real `label`+`input[type=file]` button inside it.\nProgress and failure are read out through `aria-live` — a color change in the list alone does not get the message across.",methods:[],displayName:"FileUploader",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"button" | "dropArea"',elements:[{name:"literal",value:'"button"'},{name:"literal",value:'"dropArea"'}]},description:"Figma: Variant",defaultValue:{value:'"button"',computed:!1}},multiple:{required:!1,tsType:{name:"boolean"},description:"Figma: Multiple",defaultValue:{value:"false",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Figma: Disabled",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},accept:{required:!1,tsType:{name:"string"},description:""},files:{required:!1,tsType:{name:"Array",elements:[{name:"UploadedFile"}],raw:"UploadedFile[]"},description:"The file list (controlled). If you pass it, you must update it yourself in onFilesAdd and onFileRemove."},defaultFiles:{required:!1,tsType:{name:"Array",elements:[{name:"UploadedFile"}],raw:"UploadedFile[]"},description:'The starting file list (uncontrolled). Chosen files are added as "Done" and removed with ×.',defaultValue:{value:"[]",computed:!1}},onFilesAdd:{required:!1,tsType:{name:"signature",type:"function",raw:"(files: File[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"File"}],raw:"File[]"},name:"files"}],return:{name:"void"}}},description:""},onFileRemove:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const he={title:"Components/FileUploader",component:w,tags:["autodocs"],parameters:{layout:"centered"},args:{variant:"dropArea",label:"Choose ds-source.json",helperText:"Design data exported from Figma",defaultFiles:[{id:"1",name:"ds-source.json",size:48213,status:"done"}],size:"md",disabled:!1,multiple:!1},argTypes:{variant:{control:"inline-radio",options:["button","dropArea"]},size:{control:"inline-radio",options:["sm","md","lg"]},disabled:{control:"boolean"},multiple:{control:"boolean"}}},m={args:{variant:"button"},play:async({canvasElement:t})=>{const s=oe(t);await de(s.getByTestId("ds-fileuploader")).toBeInTheDocument()}},f={args:{variant:"dropArea"}},g={args:{disabled:!0}},h={args:{multiple:!0}},u={parameters:{controls:{disable:!0}},render:t=>a.jsx("div",{style:{display:"grid",gap:16},children:["button","dropArea"].map(s=>a.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["sm","md","lg"].map(r=>a.jsx(w,{...t,variant:s,size:r},r))},s))})};var N,q,B;m.parameters={...m.parameters,docs:{...(N=m.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    variant: "button"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-fileuploader")).toBeInTheDocument();
  }
}`,...(B=(q=m.parameters)==null?void 0:q.docs)==null?void 0:B.source}}};var k,I,S;f.parameters={...f.parameters,docs:{...(k=f.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    variant: "dropArea"
  }
}`,...(S=(I=f.parameters)==null?void 0:I.docs)==null?void 0:S.source}}};var $,M,U;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(U=(M=g.parameters)==null?void 0:M.docs)==null?void 0:U.source}}};var V,C,E;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    multiple: true
  }
}`,...(E=(C=h.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var L,H,O,R,G;u.parameters={...u.parameters,docs:{...(L=u.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["button", "dropArea"] as const).map(variant => <div key={variant} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["sm", "md", "lg"] as const).map(size => <FileUploader key={size} {...args} variant={variant} size={size} />)}\r
        </div>)}\r
    </div>
}`,...(O=(H=u.parameters)==null?void 0:H.docs)==null?void 0:O.source},description:{story:"Every Figma variant side by side, to compare with Figma — Variant × Size.",...(G=(R=u.parameters)==null?void 0:R.docs)==null?void 0:G.description}}};const ve=["Button","DropArea","Disabled","Multiple","Matrix"];export{m as Button,g as Disabled,f as DropArea,u as Matrix,h as Multiple,ve as __namedExportsOrder,he as default};
