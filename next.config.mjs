export default {
 async rewrites(){return [{source:'/api/:path*',destination:(process.env.API_BASE_URL || 'http://127.0.0.1:3221') + '/api/:path*'}]},
 async redirects(){return [{source:'/index.html',destination:'/',permanent:false}]},
 async headers(){return [{source:'/:path*',headers:[
 {key:'X-Content-Type-Options',value:'nosniff'},
 {key:'Content-Security-Policy',value:"frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'"},
 {key:'Referrer-Policy',value:'same-origin'}
 ]}]}
}



