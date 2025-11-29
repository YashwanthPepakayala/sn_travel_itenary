import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '19560f2da4584dc28cef767cc4b3ce23'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'f966f96871f1430c9bfe0a67d12190f7'
                    }
                    'src_server_travel-defaults_js': {
                        table: 'sys_module'
                        id: 'b88a11588aef49c5960a8ce1ef7baf42'
                    }
                    'src_server_travel-workflow_js': {
                        table: 'sys_module'
                        id: '9e40dca15e2a4478aff13e391f7b3aa7'
                    }
                }
            }
        }
    }
}
