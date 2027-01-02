<p align="center">

<img src="https://github.com/homebridge/branding/raw/latest/logos/homebridge-wordmark-logo-vertical.png" width="150">

</p>

<span align="center">

# Homebridge Platform Plugin Template

</span>

This is a template Homebridge dynamic platform plugin and can be used as a base to help you get started developing your own plugin.

This template should be used in conjunction with the [developer documentation](https://developers.homebridge.io/). A full list of all supported service types, and their characteristics is available on this site.

### Clone As Template

Click the link below to create a new GitHub Repository using this template, or click the *Use This Template* button above.

<span align="center">

### [Create New Repository From Template](https://github.com/homebridge/homebridge-plugin-template/generate)

</span>

### Setup Development Environment

To develop Homebridge plugins you must have Node.js 22.20 or later installed, and a modern code editor such as [VS Code](https://code.visualstudio.com/). This plugin template uses [TypeScript](https://www.typescriptlang.org/) to make development easier and comes with pre-configured settings for [VS Code](https://code.visualstudio.com/) and ESLint. If you are using VS Code install these extensions:

- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

### Install Development Dependencies

Using a terminal, navigate to the project folder and run this command to install the development dependencies:

```shell
npm install
```

### Update package.json

Open the [`package.json`](./package.json) and change the following attributes:

- `name` - this should be prefixed with `homebridge-` or `@username/homebridge-`, is case-sensitive, and contains no spaces nor special characters apart from a dash `-`
- `displayName` - this is the "nice" name displayed in the Homebridge UI
- `homepage` - link to your GitHub repo's `README.md`
- `repository.url` - link to your GitHub repo
- `bugs.url` - link to your GitHub repo issues page
- `keywords` - the template ships with `homebridge-plugin` (required) and `supports-hap` (the plugin publishes accessories over HAP, which template-based plugins do). Add `supports-matter` if your plugin also registers Matter accessories itself — see the [Matter Plugins](https://github.com/homebridge/homebridge/wiki/Matter-Plugins) wiki page
  - add your own keywords too, such as the brand of your device, so users can find your plugin

When you are ready to publish the plugin you should set `private` to false, or remove the attribute entirely.

### Update Plugin Defaults

Open the [`src/settings.ts`](./src/settings.ts) file and change the default values:

- `PLATFORM_NAME` - Set this to be the name of your platform. This is the name of the platform that users will use to register the plugin in the Homebridge `config.json`.
- `PLUGIN_NAME` - Set this to be the same name you set in the [`package.json`](./package.json) file.

Open the [`config.schema.json`](./config.schema.json) file and change the following attribute:

- `pluginAlias` - set this to match the `PLATFORM_NAME` you defined in the previous step.

See the [Homebridge API docs](https://developers.homebridge.io/#/config-screen/schema#default-values) for more details on the other attributes you can set in the `config.schema.json` file.

### Build Plugin

TypeScript needs to be compiled into JavaScript before it can run. The following command will compile the contents of your [`src`](./src) directory and put the resulting code into the `dist` folder.

```shell
npm run build
```

### Link To Homebridge

Run this command so your global installation of Homebridge can discover the plugin in your development environment:

```shell
npm link
```

You can now start Homebridge, use the `-D` flag, so you can see debug log messages in your plugin:

```shell
homebridge -D
```

This works when Homebridge is installed globally with the same Node.js and npm that you run `npm link` with.

The Homebridge Raspberry Pi image and the apt package have their own Node.js under `/opt/homebridge`, and keep the plugins in `/var/lib/homebridge`. There, open the Homebridge shell with `sudo hb-shell`, and make the link from the plugin folder:

```shell
cd /var/lib/homebridge
npm link /path/to/your/plugin
```

The user that Homebridge runs as must be able to read the folder of your plugin.

The easier way while you develop is `npm run watch`, see below.

### Watch For Changes and Build Automatically

If you want to have your code compile automatically as you make changes, and restart Homebridge automatically between changes, you first need to add your plugin to `./test/hbConfig/config.json`: its name in `plugins`, as Homebridge only loads the plugins in that list, and its platform in `platforms`:
```
{
...
    "plugins": [
        "<PLUGIN_NAME>",
        "homebridge-config-ui-x"
    ],
    "platforms": [
        {
            "name": "Config",
            "port": 8581,
            "platform": "config"
        },
        {
            "name": "<PLUGIN_NAME>",
            //... any other options, as listed in config.schema.json ...
            "platform": "<PLATFORM_NAME>"
        }
    ]
}
```

and then you can run:

```shell
npm run watch
```

This will launch an instance of Homebridge in debug mode which will restart every time you make a change to the source code. It uses the config in `./test/hbConfig`, so your own Homebridge and its settings in `~/.homebridge` are not touched. You may still need to stop other running instances of Homebridge while using this command to prevent conflicts, for example when two use the same port. You can adjust the Homebridge startup command in the [`nodemon.json`](./nodemon.json) file.

### Customise Plugin

You can now start customising the plugin template to suit your requirements.

- [`src/platform.ts`](./src/platform.ts) - this is where your device setup and discovery should go.
- [`src/platformAccessory.ts`](./src/platformAccessory.ts) - this is where your accessory control logic should go, you can rename or create multiple instances of this file for each accessory type you need to implement as part of your platform plugin. You can refer to the [developer documentation](https://developers.homebridge.io/) to see what characteristics you need to implement for each service type.
- [`config.schema.json`](./config.schema.json) - update the config schema to match the config you expect from the user. See the [Plugin Config Schema Documentation](https://developers.homebridge.io/#/config-screen/schema).

### Versioning Your Plugin

Given a version number `MAJOR`.`MINOR`.`PATCH`, such as `1.4.3`, increment the:

1. **MAJOR** version when you make breaking changes to your plugin,
2. **MINOR** version when you add functionality in a backwards compatible manner, and
3. **PATCH** version when you make backwards compatible bug fixes.

You can use the `npm version` command to help you with this:

```shell
# major update / breaking changes
npm version major

# minor update / new features
npm version minor

# patch / bugfixes
npm version patch
```

### Test Before You Publish

You can run the automatic checks of [Certified by Homebridge](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge) before you publish a version. On GitHub, open the **Actions** page of your repository, choose **Homebridge Checks**, and click **Run workflow**. The result is in the summary of the run.

### Publish Package

When you are ready to publish your plugin to [npm](https://www.npmjs.com/), make sure you have removed the `private` attribute from the [`package.json`](./package.json) file then run:

```shell
npm publish
```

If you are publishing a scoped plugin, i.e. `@username/homebridge-xxx` you will need to add `--access=public` to command the first time you publish.

#### Publishing Beta Versions

You can publish *beta* versions of your plugin for other users to test before you release it to everyone.

```shell
# create a new pre-release version (eg. 2.1.0-beta.1)
npm version prepatch --preid beta

# publish to @beta
npm publish --tag beta
```

Users can then install the  *beta* version by appending `@beta` to the install command, for example:

```shell
sudo npm install -g homebridge-example-plugin@beta
```

### Best Practices

Keep the [checks for certified plugins](https://developers.homebridge.io/#/certification/checks) in mind from the start. They help you to make a plugin that is easy to use and works well with Homebridge.

### Get Certified by Homebridge

When your plugin is on npm, you can ask for it to be [Certified by Homebridge](https://developers.homebridge.io/#/certification/get-certified). The Homebridge UI shows this to users from v5.32.0, as a green shield. There are two steps:

1. **Automatic checks.** Open a [Get Certified](https://github.com/homebridge/plugins/issues/new?template=1_check-request.yml) request. The checks start by themselves, and you have the result after a few minutes.
2. **[A friendly look at your code](https://developers.homebridge.io/#/certification/get-certified#a-friendly-look-at-your-code).** When the checks pass, we read the code. Then we certify the plugin, or tell you what we would like to see changed first. This can take a few days.

Some of the automatic checks look at your GitHub repository, and this template cannot set that up for you. Do these before you open the request:

- **Push the version that is on npm to GitHub.** The `package.json` on GitHub needs the same version as npm, or a newer one.
- **Make a release on GitHub**, such as `v1.0.0`, with a few words about what is new. Do this for each version.
- **Enable private vulnerability reporting.** In the settings of your repository, go to "Advanced Security" and enable "Private vulnerability reporting". Then people can tell you about a security problem in private.
- **Enable issues**, so users can report a problem. They are on in a repository made with *Use This Template*, and off in a fork.

A tip, which you do not have to follow: publish from a GitHub workflow with [trusted publishing](https://docs.npmjs.com/trusted-publishers). Then npm shows that the package was built from your public code, and you need no npm token.

Is this your first plugin? You are very welcome, and nobody expects it to be perfect. If something is not clear, ask on your request or on the [Homebridge Discord](https://discord.gg/A7nCjbz).

### Useful Links

Note these links are here for help but are not supported/verified by the Homebridge team

- [Custom Services & Characteristics](https://developers.homebridge.io/#/api/custom-services-characteristics)
