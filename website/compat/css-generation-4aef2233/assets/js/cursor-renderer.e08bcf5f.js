(function(){let e=Object.freeze({x:36,y:54}),t=8*1024*1024;function n(e,t){if(!e)throw Error(`Cursor GLB: ${t}`)}function*r(e){n(e.byteLength>=28&&e.byteLength<=t,`invalid size`);let r=new DataView(e);n(r.getUint32(0,!0)===1179937895,`invalid signature`),n(r.getUint32(4,!0)===2,`unsupported version`),n(r.getUint32(8,!0)===e.byteLength,`truncated file`);let i,a;for(let t=12;t<e.byteLength;){n(t+8<=e.byteLength,`truncated chunk`);let o=r.getUint32(t,!0),s=r.getUint32(t+4,!0);t+=8,n(o%4==0&&t+o<=e.byteLength,`invalid chunk length`),s===1313821514?(n(!i,`duplicate JSON chunk`),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,t,o)))):s===5130562&&(n(!a,`duplicate binary chunk`),a=new DataView(e,t,o)),t+=o}n(i?.asset?.version===`2.0`&&a,`missing glTF data`),n(!i.extensionsRequired?.length,`extensions are unsupported`),n(i.buffers?.length===1&&!i.buffers[0].uri,`expected embedded buffer`),n(i.buffers[0].byteLength<=a.byteLength,`truncated binary buffer`);function*o(e,t,r=!0){let o=i.accessors?.[e],s=i.bufferViews?.[o?.bufferView],c=t===`VEC4`;n(o&&s&&s.buffer===0&&!o.sparse&&o.type===t,`unsupported accessor`);let l={5121:1,5123:2,5125:4,5126:4}[o.componentType],u=o.componentType===5126,d=c&&o.normalized===!0&&[5121,5123].includes(o.componentType);n(l&&(!o.normalized||d)&&(r?u||d:!u&&!o.normalized),`unsupported component type`);let f=t===`VEC4`?4:t===`VEC3`?3:1,p=s.byteStride??l*f,m=(s.byteOffset??0)+(o.byteOffset??0),h=m+(o.count-1)*p+l*f;n(Number.isInteger(o.count)&&o.count>0&&o.count<=1e5,`invalid vertex count`),n(Number.isInteger(m)&&m>=0&&p>=l*f&&p%l===0&&h<=(s.byteOffset??0)+s.byteLength&&h<=i.buffers[0].byteLength,`accessor outside buffer`);let g=r?new Float32Array(o.count*f):new Uint32Array(o.count);for(let e=0;e<o.count;e++){e%1024==0&&(yield);for(let t=0;t<f;t++){let r=m+e*p+t*l,i=u?a.getFloat32(r,!0):l===1?a.getUint8(r):l===2?a.getUint16(r,!0):a.getUint32(r,!0),o=d?i/(l===1?255:65535):i;n(Number.isFinite(o),`non-finite vertex`),g[e*f+t]=o}}return g}let s=[],c=new Set,l=i.scenes?.[i.scene??0]?.nodes;n(Array.isArray(l)&&l.length,`missing scene`);function*u(e){n(!c.has(e),`duplicate or cyclic node`),c.add(e);let t=i.nodes?.[e];n(t&&t.skin===void 0,`unsupported node`);let r=(e,t)=>!e||e.length===t.length&&e.every((e,n)=>Math.abs(e-t[n])<1e-5);if(n(r(t.matrix,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])&&r(t.translation,[0,0,0])&&r(t.rotation,[0,0,0,1])&&r(t.scale,[1,1,1]),`transforms must be baked in Blender`),t.mesh!==void 0){let e=i.meshes?.[t.mesh];n(e?.primitives?.length,`missing mesh`);for(let t of e.primitives){n((t.mode??4)===4&&!t.extensions,`expected uncompressed triangles`);let e=yield*o(t.attributes?.POSITION,`VEC3`),r=yield*o(t.attributes?.NORMAL,`VEC3`),a=yield*o(t.indices,`SCALAR`,!1),c=t.attributes?.COLOR_0===void 0?null:yield*o(t.attributes.COLOR_0,`VEC4`);n(r.length===e.length&&a.length%3==0&&a.every(t=>t<e.length/3),`invalid triangle data`),n(!t.targets||t.targets.length<=1,`expected one Grip morph`);let l=t.targets?.[0],u=l?.POSITION===void 0?null:yield*o(l.POSITION,`VEC3`),d=l?.NORMAL===void 0?null:yield*o(l.NORMAL,`VEC3`);n((!u||u.length===e.length)&&(!d||d.length===r.length),`invalid morph data`),n(!c||c.length===e.length/3*4&&c.every(e=>e>=0&&e<=1),`invalid cavity colors`);let f=new Float32Array(e.length/3*16);for(let t=0;t<e.length/3;t++){t%1024==0&&(yield);for(let n=0;n<3;n++)f[t*16+n]=e[t*3+n],f[t*16+3+n]=r[t*3+n],f[t*16+6+n]=u?.[t*3+n]??0,f[t*16+9+n]=d?.[t*3+n]??0;for(let e=0;e<4;e++)f[t*16+12+e]=c?.[t*4+e]??1}let p=(i.materials?.[t.material])?.pbrMetallicRoughness?.baseColorFactor??[.62,.59,.52,1];n(p.length===4&&p.every(e=>Number.isFinite(e)&&e>=0&&e<=1),`invalid material color`),s.push({vertices:f,indices:a,color:p})}}for(let e of t.children??[])yield*u(e)}for(let e of l)yield*u(e);return n(s.length>0,`empty scene`),s}let i=typeof document<`u`?document.currentScript?.src:null,a=new Map,o=null,s=0,c=0;function l(e=new DOMException(`Cursor decoding aborted`,`AbortError`)){clearTimeout(s),s=0,o?.terminate(),o=null;for(let t of a.values())t.finish(e);a.clear()}function u(){a.size||(clearTimeout(s),s=setTimeout(l,1e4))}async function d(e,t){let n=r(e);for(;;){if(t.aborted)throw new DOMException(`Cursor decoding aborted`,`AbortError`);let e=n.next();if(e.done)return e.value;globalThis.scheduler?.yield?await globalThis.scheduler.yield():typeof setTimeout<`u`&&await new Promise(e=>setTimeout(e,0))}}async function f(e,r){if(r.aborted)throw new DOMException(`Cursor decoding aborted`,`AbortError`);if(n(e.byteLength>=28&&e.byteLength<=t,`invalid size`),!i||typeof Worker>`u`)return d(e,r);if(a.size>=2)throw Error(`Cursor decoder queue is full`);if(clearTimeout(s),s=0,!o){try{o=new Worker(i)}catch{return d(e,r)}let t=o;o.onmessage=({data:e})=>{if(o!==t)return;let n=a.get(e?.id);n&&(a.delete(e.id),n.finish(e.error?Error(e.error):null,e.model),u())},o.onerror=()=>{o===t&&l(Error(`Cursor decoder worker failed`))},o.onmessageerror=()=>{o===t&&l(Error(`Cursor decoder reply failed`))}}return new Promise((t,n)=>{let i=++c,s,u=()=>{a.delete(i),d(new DOMException(`Cursor decoding aborted`,`AbortError`)),a.size||l()},d=(e,i)=>{clearTimeout(s),r.removeEventListener(`abort`,u),e?n(e):t(i)};a.set(i,{finish:d}),r.addEventListener(`abort`,u,{once:!0}),s=setTimeout(()=>l(Error(`Cursor decoding timed out`)),8e3);try{o.postMessage({id:i,buffer:e},[e])}catch(e){l(e)}})}typeof window<`u`&&window.addEventListener?.(`pagehide`,()=>l());async function p(n,{pointerUrl:r,handUrl:i,signal:a,onFailure:o}={}){if(!navigator.gpu)throw Error(`WebGPU is unavailable`);let s=new AbortController,c=new Set,l,u,d,p,m,h,g=!1,_=0;function v(){if(!g){g=!0,a?.removeEventListener(`abort`,v),s.abort();for(let e of c)e.destroy();c.clear(),d?.destroy(),p?.destroy(),u?.unconfigure(),l?.destroy()}}function y(){if(g||a?.aborted)throw new DOMException(`Cursor initialization aborted`,`AbortError`)}function b(e){g||(v(),o?.(e))}a?.addEventListener(`abort`,v,{once:!0});try{y();let a=await navigator.gpu.requestAdapter({powerPreference:`low-power`});if(y(),!a)throw Error(`No WebGPU adapter is available`);let o=await a.requestDevice();if(g&&(o.destroy(),y()),l=o,l.lost.then(e=>b(Error(`Cursor GPU lost: ${e.message}`))),l.addEventListener(`uncapturederror`,e=>{e.preventDefault(),b(e.error)}),u=n.getContext(`webgpu`),!u)throw Error(`WebGPU canvas is unavailable`);let w=navigator.gpu.getPreferredCanvasFormat();u.configure({device:l,format:w,alphaMode:`premultiplied`});async function T(e){let n=await fetch(e,{signal:s.signal,credentials:`same-origin`});if(!n.ok)throw Error(`Cursor asset request failed (${n.status})`);if(Number(n.headers.get(`content-length`))>t)throw Error(`Cursor asset exceeds size limit`);let r=await n.arrayBuffer();return y(),f(r,s.signal)}let E=await Promise.all([T(r),T(i)]);y(),l.pushErrorScope(`validation`);let D=l.createShaderModule({label:`Marble cursor`,code:`
        struct Scene {
            motion: vec4f,
            projection: vec4f,
        };
        @group(0) @binding(0) var<uniform> scene: Scene;
        @group(1) @binding(0) var<uniform> baseColor: vec4f;

        struct Vertex {
            @location(0) position: vec3f,
            @location(1) normal: vec3f,
            @location(2) gripPosition: vec3f,
            @location(3) gripNormal: vec3f,
            @location(4) cavity: vec4f,
        };
        struct Surface {
            @builtin(position) position: vec4f,
            @location(0) normal: vec3f,
            @location(1) localPosition: vec3f,
            @location(2) cavity: f32,
        };

        fn turn(v: vec3f) -> vec3f {
            let cx = cos(scene.motion.x);
            let sx = sin(scene.motion.x);
            let cy = cos(scene.motion.y);
            let sy = sin(scene.motion.y);
            let p = vec3f(v.x, cx * v.y - sx * v.z, sx * v.y + cx * v.z);
            return vec3f(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
        }

        @vertex fn vertex(input: Vertex) -> Surface {
            let local = input.position + input.gripPosition * scene.motion.w;
            // Rotate and compress around the authored tip at (0, 0, 0).
            // The pixel hotspot stays fixed even when the body has momentum.
            let p = turn(local) * (1.0 - scene.motion.z * 0.065);
            var out: Surface;
            out.position = vec4f(
                p.xy * scene.projection.xy + scene.projection.zw,
                0.5 - p.z * 0.12,
                1.0
            );
            out.normal = turn(input.normal + input.gripNormal * scene.motion.w);
            out.localPosition = local;
            out.cavity = input.cavity.r;
            return out;
        }

        @fragment fn fragment(input: Surface) -> @location(0) vec4f {
            let n = normalize(input.normal);
            let key = normalize(vec3f(-0.55, 0.8, 1.0));
            let rim = normalize(vec3f(0.9, -0.2, 0.45));
            let diffuse = max(dot(n, key), 0.0);
            let edge = max(dot(n, rim), 0.0);
            let grain = fract(sin(dot(floor(input.localPosition * 150.0),
                vec3f(12.9898, 78.233, 37.719))) * 43758.5453);
            let p = input.localPosition;
            let warp = sin(p.y * 5.0 + p.z * 3.7) * 0.5 + sin(p.x * 2.3) * 0.35;
            let field = abs(sin(p.x * 6.2 + p.y * 3.3 + p.z * 2.8 + warp));
            let vein = 1.0 - smoothstep(0.018, 0.070, field);
            let marble = baseColor.rgb * (0.985 + grain * 0.03)
                * mix(vec3f(1.0), vec3f(0.70, 0.73, 0.74), vein * 0.18);
            let sky = 0.5 + 0.5 * n.y;
            let light = mix(vec3f(0.26, 0.27, 0.30), vec3f(0.36, 0.375, 0.40), sky)
                + diffuse * vec3f(0.84, 0.81, 0.76)
                + edge * vec3f(0.11, 0.13, 0.16);
            let specular = pow(max(dot(n, normalize(key + vec3f(0.0, 0.0, 1.0))), 0.0), 30.0) * 0.06;
            let linear = marble * light * input.cavity + specular;
            let srgb = mix(linear * 12.92,
                1.055 * pow(max(linear, vec3f(0.0)), vec3f(1.0 / 2.4)) - 0.055,
                step(vec3f(0.0031308), linear));
            return vec4f(clamp(srgb, vec3f(0.0), vec3f(1.0)), 1.0);
        }
    `}),O=await l.createRenderPipelineAsync({label:`Marble cursor`,layout:`auto`,vertex:{module:D,entryPoint:`vertex`,buffers:[{arrayStride:64,attributes:[...[0,1,2,3].map(e=>({shaderLocation:e,offset:e*12,format:`float32x3`})),{shaderLocation:4,offset:48,format:`float32x4`}]}]},fragment:{module:D,entryPoint:`fragment`,targets:[{format:w}]},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:`depth24plus`,depthWriteEnabled:!0,depthCompare:`less`},multisample:{count:4}});y();function x(e,t){let n=l.createBuffer({size:Math.ceil(e.byteLength/4)*4,usage:t,mappedAtCreation:!0});return c.add(n),new Uint8Array(n.getMappedRange()).set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),n.unmap(),n}let k=new Float32Array(8);k.set([104/192,104/192,2*e.x/192-1,1-2*e.y/192],4);let A=x(k,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),j=l.createBindGroup({layout:O.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:A}}]}),M=E.map(e=>e.map(e=>({vertices:x(e.vertices,GPUBufferUsage.VERTEX),indices:x(e.indices,GPUBufferUsage.INDEX),count:e.indices.length,material:l.createBindGroup({layout:O.getBindGroupLayout(1),entries:[{binding:0,resource:{buffer:x(new Float32Array(e.color),GPUBufferUsage.UNIFORM)}}]})}))),N=await l.popErrorScope();if(y(),N)throw N;function S(){let e=Math.round(192*Math.min(window.devicePixelRatio||1,2));_!==e&&(_=e,n.width=e,n.height=e,d?.destroy(),p?.destroy(),d=l.createTexture({size:[e,e],sampleCount:4,format:w,usage:GPUTextureUsage.RENDER_ATTACHMENT}),p=l.createTexture({size:[e,e],sampleCount:4,format:`depth24plus`,usage:GPUTextureUsage.RENDER_ATTACHMENT}),m=d.createView(),h=p.createView())}let P=(e,t,n)=>Number.isFinite(e)?Math.max(t,Math.min(n,e)):0;function C({mode:e=`arrow`,tiltX:t=0,tiltY:n=0,press:r=0,grip:i=0}={}){if(g)return!1;try{S(),k[0]=.04+P(t,-1.6,1.6),k[1]=-.08+P(n,-1.6,1.6),k[2]=P(r,0,1),k[3]=P(i,0,1),l.queue.writeBuffer(A,0,k);let a=l.createCommandEncoder({label:`Cursor frame`}),o=a.beginRenderPass({colorAttachments:[{view:m,resolveTarget:u.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:`clear`,storeOp:`discard`}],depthStencilAttachment:{view:h,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}});o.setPipeline(O),o.setBindGroup(0,j);for(let t of M[e===`arrow`?0:1])o.setBindGroup(1,t.material),o.setVertexBuffer(0,t.vertices),o.setIndexBuffer(t.indices,`uint32`),o.drawIndexed(t.count);return o.end(),l.queue.submit([a.finish()]),!0}catch(e){return b(e),!1}}return{render:C,dispose:v,size:192,hotspot:e}}catch(e){throw v(),e}}if(typeof window>`u`){globalThis.onmessage=({data:e})=>{if(!(!Number.isSafeInteger(e?.id)||e.id<1))try{let t=r(e.buffer),n;do n=t.next();while(!n.done);let i=n.value;globalThis.postMessage({id:e.id,model:i},i.flatMap(e=>[e.vertices.buffer,e.indices.buffer]))}catch(t){globalThis.postMessage({id:e.id,error:t.message})}};return}window.__engCursorRenderer={create:p}})();