import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{r as K}from"./index-kmstmYw1.js";import{within as u,expect as a,userEvent as y,fn as O}from"./index-DH-M5T-F.js";import{B as k}from"./Button-CHBSSkvd.js";const v=K.forwardRef(function({children:n,as:t="span",variant:s="body",tone:o="default",id:d,lang:l,dir:i},c){const G=t;return r.jsx(G,{ref:c,id:d,lang:l,dir:i,className:`ds-text ds-text--${s} ds-text--${o}`,"data-testid":"ds-text",children:n})});v.__docgenInfo={description:"Single source for static text and native headings. Starter spec Text revision 2.",methods:[],displayName:"Text",props:{children:{required:!0,tsType:{name:"ReactNode"},description:"The text to show. Give headings meaningful text."},as:{required:!1,tsType:{name:"union",raw:'"span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"',elements:[{name:"literal",value:'"span"'},{name:"literal",value:'"p"'},{name:"literal",value:'"h1"'},{name:"literal",value:'"h2"'},{name:"literal",value:'"h3"'},{name:"literal",value:'"h4"'},{name:"literal",value:'"h5"'},{name:"literal",value:'"h6"'}]},description:"Meaning in the document (which HTML tag is used, such as a paragraph or a heading). Independent of the visual preset.",defaultValue:{value:'"span"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"body" | "body-sm" | "title"',elements:[{name:"literal",value:'"body"'},{name:"literal",value:'"body-sm"'},{name:"literal",value:'"title"'}]},description:"An approved combination of typography tokens.",defaultValue:{value:'"body"',computed:!1}},tone:{required:!1,tsType:{name:"union",raw:'"default" | "secondary"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"secondary"'}]},description:"Semantic color of the text.",defaultValue:{value:'"default"',computed:!1}},id:{required:!1,tsType:{name:"string"},description:""},lang:{required:!1,tsType:{name:"string"},description:""},dir:{required:!1,tsType:{name:"union",raw:'"ltr" | "rtl" | "auto"',elements:[{name:"literal",value:'"ltr"'},{name:"literal",value:'"rtl"'},{name:"literal",value:'"auto"'}]},description:""}}};const b=["span","p","h1","h2","h3","h4","h5","h6"],T=["body","body-sm","title"],B=["default","secondary"],C=K.createRef(),g=O(),Y={title:"Components/Text",component:v,tags:["autodocs"],parameters:{layout:"padded"},decorators:[e=>r.jsxs(r.Fragment,{children:[r.jsx("style",{children:"body { background: var(--color-bg); }"}),r.jsx("div",{style:{background:"var(--color-bg)",color:"var(--color-text)",padding:"calc(var(--spacing) * 4)"},children:r.jsx(e,{})})]})],args:{children:"Starter text"},argTypes:{as:{control:"select",options:b},variant:{control:"inline-radio",options:T},tone:{control:"inline-radio",options:B}}};async function w(e,n,t){const s=e.ownerDocument,o=s.createElement("span"),d={body:"--text-body-1","body-sm":"--text-body-2",title:"--text-title"}[n];o.style.fontFamily="var(--font-sans)",o.style.fontSize=`var(${d})`,o.style.fontWeight=`var(--font-weight-${n==="title"?"medium":"regular"})`,o.style.lineHeight=`var(--leading-${n==="title"?"tight":"normal"})`,o.style.color=`var(--color-text${t==="secondary"?"-secondary":""})`,o.style.backgroundColor="var(--color-bg)",e.parentElement.append(o);try{const l=s.defaultView.getComputedStyle(e),i=s.defaultView.getComputedStyle(o);await a(s.defaultView.getComputedStyle(s.body).backgroundColor).toBe(i.backgroundColor);for(const c of["fontFamily","fontSize","fontWeight","lineHeight","color"])await a(l[c]).toBe(i[c]);await a(parseFloat(l.marginTop)).toBe(0),await a(parseFloat(l.marginBottom)).toBe(0),await a(e).not.toHaveAttribute("tabindex")}finally{o.remove()}}const x={render:e=>r.jsx(v,{...e,ref:C}),play:async({args:e,canvasElement:n})=>{const t=u(n).getByTestId("ds-text");await a(t.tagName.toLowerCase()).toBe(e.as??"span"),await a(t).toHaveTextContent(String(e.children)),await a(C.current).toBe(t),await w(t,e.variant??"body",e.tone??"default")}},h={args:{as:"p",variant:"body-sm",tone:"secondary",children:"Secondary text",id:"text-detail",lang:"en",dir:"auto"},play:async({args:e,canvasElement:n})=>{const t=u(n).getByTestId("ds-text");await a(t.tagName).toBe("P"),await a(t).toHaveTextContent(String(e.children)),await a(t).toHaveAttribute("id",e.id),await a(t).toHaveAttribute("lang",e.lang),await a(t).toHaveAttribute("dir",e.dir),await w(t,e.variant,e.tone)}},f={args:{as:"h1",variant:"title",children:"Page title"},play:async({args:e,canvasElement:n})=>{const t=u(n).getByRole("heading",{level:1,name:String(e.children)});await a(t.tagName).toBe("H1"),await w(t,"title","default")}},m={parameters:{controls:{disable:!0}},render:()=>r.jsx("div",{style:{display:"grid",gap:"calc(var(--spacing) * 3)"},children:b.flatMap(e=>T.flatMap(n=>B.map(t=>r.jsx(v,{as:e,variant:n,tone:t,children:`${e} / ${n} / ${t}`},`${e}-${n}-${t}`))))}),play:async({canvasElement:e})=>{const n=u(e),t=n.getAllByTestId("ds-text");await a(t).toHaveLength(48);let s=0;for(const o of b)for(const d of T)for(const l of B){const i=t[s++],c=`${o} / ${d} / ${l}`;await a(i.tagName.toLowerCase()).toBe(o),await a(i).toHaveTextContent(c),o.startsWith("h")?await a(n.getByRole("heading",{level:Number(o[1]),name:c})).toBe(i):await a(i).not.toHaveAttribute("role"),await w(i,d,l)}}},p={parameters:{controls:{disable:!0}},render:()=>r.jsxs("div",{children:[r.jsx(k,{onClick:g,children:"Previous action"}),r.jsx(v,{children:"Static text"}),r.jsx(k,{onClick:g,children:"Next action"})]}),play:async({canvasElement:e})=>{const n=u(e),[t,s]=n.getAllByRole("button");g.mockClear(),await y.click(t),await y.click(s),await a(g).toHaveBeenCalledTimes(2),t.focus(),await y.tab(),await a(s).toHaveFocus(),await a(n.getByTestId("ds-text")).not.toHaveAttribute("tabindex"),await y.tab({shift:!0}),await a(t).toHaveFocus()}};var H,S,$;x.parameters={...x.parameters,docs:{...(H=x.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: args => <Text {...args} ref={rootRef} />,
  play: async ({
    args,
    canvasElement
  }) => {
    const element = within(canvasElement).getByTestId("ds-text");
    await expect(element.tagName.toLowerCase()).toBe(args.as ?? "span");
    await expect(element).toHaveTextContent(String(args.children));
    await expect(rootRef.current).toBe(element);
    await checkTypography(element, args.variant ?? "body", args.tone ?? "default");
  }
}`,...($=(S=x.parameters)==null?void 0:S.docs)==null?void 0:$.source}}};var E,A,N;h.parameters={...h.parameters,docs:{...(E=h.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    as: "p",
    variant: "body-sm",
    tone: "secondary",
    children: "Secondary text",
    id: "text-detail",
    lang: "en",
    dir: "auto"
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const element = within(canvasElement).getByTestId("ds-text");
    await expect(element.tagName).toBe("P");
    await expect(element).toHaveTextContent(String(args.children));
    await expect(element).toHaveAttribute("id", args.id);
    await expect(element).toHaveAttribute("lang", args.lang);
    await expect(element).toHaveAttribute("dir", args.dir);
    await checkTypography(element, args.variant!, args.tone!);
  }
}`,...(N=(A=h.parameters)==null?void 0:A.docs)==null?void 0:N.source}}};var j,R,F;f.parameters={...f.parameters,docs:{...(j=f.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    as: "h1",
    variant: "title",
    children: "Page title"
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const element = within(canvasElement).getByRole("heading", {
      level: 1,
      name: String(args.children)
    });
    await expect(element.tagName).toBe("H1");
    await checkTypography(element, "title", "default");
  }
}`,...(F=(R=f.parameters)==null?void 0:R.docs)==null?void 0:F.source}}};var I,M,q,L,P;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: "grid",
    gap: "calc(var(--spacing) * 3)"
  }}>\r
    {tags.flatMap(as => variants.flatMap(variant => tones.map(tone => <Text key={\`\${as}-\${variant}-\${tone}\`} as={as} variant={variant} tone={tone}>{\`\${as} / \${variant} / \${tone}\`}</Text>)))}\r
  </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("ds-text");
    await expect(elements).toHaveLength(48);
    let index = 0;
    for (const as of tags) for (const variant of variants) for (const tone of tones) {
      const element = elements[index++]!;
      const text = \`\${as} / \${variant} / \${tone}\`;
      await expect(element.tagName.toLowerCase()).toBe(as);
      await expect(element).toHaveTextContent(text);
      if (as.startsWith("h")) await expect(canvas.getByRole("heading", {
        level: Number(as[1]),
        name: text
      })).toBe(element);else await expect(element).not.toHaveAttribute("role");
      await checkTypography(element, variant, tone);
    }
  }
}`,...(q=(M=m.parameters)==null?void 0:M.docs)==null?void 0:q.source},description:{story:"8 tags × 3 presets × 2 tones. Checks the look and the meaning separately.",...(P=(L=m.parameters)==null?void 0:L.docs)==null?void 0:P.description}}};var V,W,_,z,D;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div>\r
    <Button onClick={keyboardClick}>Previous action</Button>\r
    <Text>Static text</Text>\r
    <Button onClick={keyboardClick}>Next action</Button>\r
  </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const [before, after] = canvas.getAllByRole("button");
    keyboardClick.mockClear();
    await userEvent.click(before!);
    await userEvent.click(after!);
    await expect(keyboardClick).toHaveBeenCalledTimes(2);
    before!.focus();
    await userEvent.tab();
    await expect(after).toHaveFocus();
    await expect(canvas.getByTestId("ds-text")).not.toHaveAttribute("tabindex");
    await userEvent.tab({
      shift: true
    });
    await expect(before).toHaveFocus();
  }
}`,...(_=(W=p.parameters)==null?void 0:W.docs)==null?void 0:_.source},description:{story:"Checks that static Text does not get in the way when Tab moves between buttons.",...(D=(z=p.parameters)==null?void 0:z.docs)==null?void 0:D.description}}};const Z=["Default","BodySmall","Title","Matrix","KeyboardFlow"];export{h as BodySmall,x as Default,p as KeyboardFlow,m as Matrix,f as Title,Z as __namedExportsOrder,Y as default};
