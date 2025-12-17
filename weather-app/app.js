const yargs = require('yargs/yargs');
const chalk = require('chalk');

const weatherData = {
    'New York': { temperature: '15°C', condition: 'Cloudy' },
    'Los Angeles': { temperature: '22°C', condition: 'Sunny' },
    'Chicago': { temperature: '10°C', condition: 'Rainy' },
    'Miami': { temperature: '28°C', condition: 'Sunny' },
};

const argv = yargs(process.argv).option('city', {
    alias: 'c',
    description: 'City to fetch weather for',
    type: 'string',
    demandOption: true
}).help().argv;

const city = argv.city;
const weather = weatherData[city];

if (weather) {
    console.log(chalk.blue.bold(`Weather in ${city}:`));
    console.log(chalk.green(`Temperature: ${weather.temperature}`));
    console.log(chalk.yellow(`Condition: ${weather.condition}`));
} else {
    console.log(chalk.red(`No weather data available for ${city}.`));
}