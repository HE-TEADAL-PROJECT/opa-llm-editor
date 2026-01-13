import { fail, redirect } from '@sveltejs/kit';
import fs from 'fs';
import { exec, spawn } from 'child_process'; // Import spawn
import { env } from '$env/dynamic/private';

const pocketbaseFrontendUrl = env.POCKETBASE_FRONTEND_URL || 'http://0.0.0.0:8090';

export async function load({ request, locals }: { locals: any, request: Request }): Promise<{ policies: JSON, pocketbaseFrontendUrl: string }> {   
    var policies = []
    try {
        policies = await locals.pb.collection('policies').getFullList({
            sort: '-created',
        });
    }
    catch(error) {
        console.log(error)
    }
	return { policies: policies, pocketbaseFrontendUrl: pocketbaseFrontendUrl };
}

/** @type {import('./$types').Actions} */
export const actions = {
    login: async ({ request, locals }: { locals: any, request: Request }): Promise<any> => {
        const data = await request.formData();
        const username = data.get('username') as string;
        const password = data.get('password') as string;
        try {
            await locals.pb.collection('users').authWithPassword(username, password);
        }
        catch(error) {
            return fail(400, {
                success: false,
                details:{ field:'login', message:"Invalid username or password"}
            });
        }
        redirect(303,'/');
    },

    logout: async ({ request, locals }: { locals: any, request: Request }): Promise<void> => {
        locals.pb.authStore.clear();
        locals.user = undefined;
        redirect(303,'/');
    },

	newPolicy: async ({ request, locals }: { locals: any, request: Request }): Promise<any> => {
		try {
			const data = await request.formData();
			const name = data.get('name') as string;
			const content = data.get('content') as string;

			if (!name || !content || name.trim().length === 0 || content.trim().length === 0) {
				return fail(400, {
					success: false,
					details: { field: 'newPolicy', message: 'Policy name and content are required.' }
				});
			}

			// Updated parseRegoCode function using spawn
			function parseRegoCode(regoContent: string): Promise<boolean> {
				return new Promise((resolve, reject) => {
					let opaProcess;
					try {
						opaProcess = spawn('opa', ['parse', '/dev/stdin']);
					} catch (err) {
						return reject(new Error('OPA binary not found. Please ensure OPA is installed and in your PATH.'));
					}
					let stderr = '';
					let stdout = '';

					opaProcess.stdin.write(regoContent);
					opaProcess.stdin.end();

					opaProcess.stdout.on('data', (data) => {
						stdout += data.toString();
					});

					opaProcess.stderr.on('data', (data) => {
						stderr += data.toString();
					});

					opaProcess.on('close', (code) => {
						if (code === 0) {
							resolve(true);
						} else {
							reject(new Error(`Invalid Rego code: ${stderr}`));
						}
					});

					opaProcess.on('error', (err) => {
						reject(new Error('Failed to start OPA process. Please ensure OPA is installed and in your PATH.'));
					});
				});
			}

			let validRego = false;
			try {
				validRego = await parseRegoCode(content);
			} catch (error: any) {
				console.error('Rego parsing failed:', error);
				return fail(400, {
					success: false,
					details: { field: 'newPolicy', message: error.message || 'Invalid rego code in policy content.' }
				});
			}

			if (!validRego) {
				return fail(400, {
					success: false,
					details: { field: 'newPolicy', message: 'Invalid rego code in policy content.' }
				});
			}

			try {
				const record = await locals.pb.collection('policies').create({ name, content });
				return {
					success: true,
					details: { field: 'newPolicy', message: 'Successfully created new policy' }
				};
			} catch (pbError: any) {
				console.error('Pocketbase error:', pbError);
				return fail(500, {
					success: false,
					details: { field: 'newPolicy', message: pbError?.message || 'Failed to create policy in database.' }
				});
			}
		} catch (err: any) {
			console.error('Unexpected error in newPolicy:', err);
			return fail(500, {
				success: false,
				details: { field: 'newPolicy', message: err?.message || 'An unexpected error occurred while creating the policy.' }
			});
		}
	},

    editPolicy: async ({ request, locals }: { locals: any, request: Request }): Promise<any> => {
		const data = await request.formData();
        const id = data.get('id') as string;
		const name = data.get('name') as string;
		const content = data.get('content') as string;
        if(name.length > 0 && content.length > 0) {
             // Updated parseRegoCode function using spawn (same as in newPolicy)
             function parseRegoCode(regoContent: string): Promise<boolean> {
                return new Promise((resolve, reject) => {
                    const opaProcess = spawn('opa', ['parse', '/dev/stdin']);
                    let stderr = '';
                    let stdout = '';

                    opaProcess.stdin.write(regoContent);
                    opaProcess.stdin.end();

                    opaProcess.stdout.on('data', (data) => {
                        stdout += data.toString();
                    });

                    opaProcess.stderr.on('data', (data) => {
                        stderr += data.toString();
                    });

                    opaProcess.on('close', (code) => {
                        if (code === 0) {
                            console.log(`Rego parsed successfully.`);
                            resolve(true);
                        } else {
                            console.error(`Invalid rego (opa parse exited with code ${code}): ${stderr}`);
                            reject(new Error(`Invalid Rego code: ${stderr}`));
                        }
                    });

                    opaProcess.on('error', (err) => {
                        console.error('Failed to start opa process:', err);
                        reject(err);
                    });
                });
            }

            let validRego = false;
            try {
                validRego = await parseRegoCode(content);
            } catch (error) {
                 console.error("Rego parsing failed:", error);
                // validRego remains false
            }

            if(!validRego) {
                return fail(400, {
                    success: false,
                    details:{ field:'editPolicy', message:"Invalid rego code in policy content"}
                });
            }

            const data = {
                "name": name,
                "content": content
            };
            const record = await locals.pb.collection('policies').update(id, data);

            return {
                success: true,
                details:{ field:'editPolicy', message:"Policy successfully edited"}
            }; 
        } else {
            return fail(400, {
                success: false,
                details:{ field:'editPolicy', message:"Invalid policy name or content"}
            });
        }
	},

    delete: async ({ request, locals }: { locals: any, request: Request }): Promise<any> => {
        const data = await request.formData();
        const id = data.get('id') as string;
        if(id.length > 0) {
            await locals.pb.collection('policies').delete(id);
            return {
                success: true,
                details:{ field:'deletePolicy', message:"Policy successfully deleted"}
            }; 
        } else {
            return fail(400, {
                success: false,
                details:{ field:'deletePolicy', message:"Failed to delete policy"}
            });
        }
	},

	   generatePolicy: async ({ request }: { request: Request }): Promise<any> => {
	       const formData = await request.formData();
	       const description = formData.get('content') as string;

	       if (!description || !description.trim()) {
	           return fail(400, {
	               success: false,
	               details: { field: 'generatePolicy', message: "Please provide a description for policy generation" }
	           });
	       }

	       const API_ENDPOINT = env.LLM_API_ENDPOINT || 'http://localhost:8000/generate-policy';

	       try {
	           const response = await fetch(API_ENDPOINT, {
	               method: 'POST',
	               headers: {
	                   'Content-Type': 'application/json',
	                   'Accept': 'application/json'
	               },
	               body: JSON.stringify({ description: description })
	           });

	           if (!response.ok) {
	               let errorMessage = 'Failed to generate policy';
	               try {
	                   const errorData = await response.json();
	                   errorMessage = errorData.detail || errorMessage;
	               } catch (e) {
	                   errorMessage = `API server error: ${response.status} ${response.statusText}`;
	               }
	               console.error(`API Error (${response.status}): ${errorMessage}`);
	               return fail(response.status, {
	                   success: false,
	                   details: { field: 'generatePolicy', message: errorMessage }
	               });
	           }

	           let data;
	           try {
	               data = await response.json();
	               if (!data.rego_code) {
	                    console.error('API Error: Invalid response format, missing rego_code field');
	                    return fail(500, {
	                       success: false,
	                       details: { field: 'generatePolicy', message: 'Invalid response format from API: missing rego_code field' }
	                   });
	               }
	               return {
	                   success: true,
	                   generatedCode: data.rego_code,
	                   details: { field: 'generatePolicy', message: 'Policy generated successfully!' }
	               };
	           } catch (e) {
	                console.error('API Error: Failed to parse server response:', e);
	                return fail(500, {
	                   success: false,
	                   details: { field: 'generatePolicy', message: 'Failed to parse API server response.' }
	               });
	           }
	       } catch (error: any) {
	           console.error('Error calling generation API:', error);
	            let errorMessage = 'An unknown error occurred during generation';
	            if (error.cause && typeof error.cause === 'object' && 'code' in error.cause) {
	                if (error.cause.code === 'ECONNREFUSED') {
	                   errorMessage = `Network error: Could not connect to the generation API server at ${API_ENDPOINT}. Please ensure it's running.`;
	                } else {
	                   errorMessage = `Network error: ${error.cause.code}`;
	                }
	            } else if (error instanceof Error) {
	                errorMessage = error.message;
	            }
	            return fail(500, {
	               success: false,
	               details: { field: 'generatePolicy', message: errorMessage }
	           });
	       }
	   },

	   bundlePolicies: async ({ request, locals }: { locals: any, request: Request }): Promise<any> => {
	       console.log("Bundling policies...");
	       if (!fs.existsSync("./policiesBundle")) {
            fs.mkdirSync("./policiesBundle");
        }
        const policiesJson = await locals.pb.collection('policies').getFullList({
            sort: '-created',
        });
        const policies = Array.isArray(policiesJson) ? policiesJson : [];
        if(policies.length > 0) {
            for(const policy of policies) {
                const name = policy.name;
                const content = policy.content;
                fs.writeFile("./policiesBundle/" +name + ".rego", content, (err) => {
                    if (err) {
                        console.log(err);
                    }
                });
            }
            function bundleCommand() {
                return new Promise((resolve, reject) => {
                    exec('opa build -b policiesBundle/', (error, stdout, stderr) => {
                        if (error) {
                            console.error(`Bundling error: ${error}`);
                            reject(error);
                        } else {
                            console.log(`Policies bundled: ${stdout}`);
                            resolve(stdout);
                        }
                    });
                });
            }
            const failedBundling = (await bundleCommand().then().catch(function(rej) {
                return true
            }));
            fs.readdir('./policiesBundle', (err, files) => {
                if (err) {
                    console.log(err);
                }
                for (const file of files) {
                    fs.unlink('./policiesBundle/' + file, (err) => {
                        if (err) {
                            console.log(err);
                        }
                    });
                }
            });
            if (failedBundling) {
                return fail(400, {
                    success: false,
                    details:{ field:'bundle', message:"Invalid policies"}
                });
            }
        } else {
            console.log("no policies to bundle");
        }
        return {
            success: true,
            details:{ field:'bundle', message:"Policies bundled"}
        };
	},
};