const cspHeader = 'Content-Security-Policy';
const developmentCsp = (policy) =>
  policy.replace(
    "script-src 'self' 'unsafe-inline';",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval';",
  );
const localHttpTestCsp = (policy) => policy.replace(/;\s*upgrade-insecure-requests\b/, '');

module.exports = ({ config }) => {
  const useLocalHttpTestCsp = process.env.ONE_MORE_LOCAL_HTTP_E2E === '1';
  if (process.env.NODE_ENV !== 'development' && !useLocalHttpTestCsp) return config;

  const configureCsp = (policy) => {
    const developmentPolicy =
      process.env.NODE_ENV === 'development' ? developmentCsp(policy) : policy;
    return useLocalHttpTestCsp ? localHttpTestCsp(developmentPolicy) : developmentPolicy;
  };

  const plugins = config.plugins.map((plugin) => {
    if (!Array.isArray(plugin) || plugin[0] !== 'expo-router') return plugin;

    const [name, options] = plugin;
    return [
      name,
      {
        ...options,
        headers: {
          ...options.headers,
          [cspHeader]: configureCsp(options.headers[cspHeader]),
        },
      },
    ];
  });

  const router = config.extra?.router;
  return {
    ...config,
    plugins,
    extra: {
      ...config.extra,
      router: {
        ...router,
        headers: {
          ...router.headers,
          [cspHeader]: configureCsp(router.headers[cspHeader]),
        },
      },
    },
  };
};
