const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const minify = require('gulp-minify');
const sourcemaps = require('gulp-sourcemaps');

// Source file paths
const sassFiles = 'src/assets/scss/styles.scss';
const sassWatchFiles = 'src/assets/scss/**/*.scss';
const jsFiles = 'src/assets/js/*.js';
const bootstrapJsFile = 'node_modules/bootstrap/dist/js/bootstrap.bundle.js';
const bootstrapCssFile = 'node_modules/bootstrap/dist/css/bootstrap.min.css';
const bootstrapFonts = 'node_modules/bootstrap/dist/fonts/**/*';

// Destination folder paths
const cssDest = './assets/css';
const jsDest = './assets/js';
const fontsDest = './assets/fonts';

// Compile Sass and concatenate with Bootstrap CSS
gulp.task('sass', function () {
  return gulp
    .src([sassFiles, bootstrapCssFile])
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(concat('styles.css'))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(cssDest));
});

// Concatenate and minify JavaScript
gulp.task('scripts', function () {
  return gulp
    .src([
      jsFiles,
      bootstrapJsFile
    ])
    .pipe(sourcemaps.init())
    .pipe(concat('scripts.js'))
    .pipe(minify())
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(jsDest));
});

// Copy Bootstrap Fonts
gulp.task('copy-bootstrap-fonts', function () {
  return gulp
    .src(bootstrapFonts)
    .pipe(gulp.dest(fontsDest));
});

// Watch for changes in Sass and JavaScript files
gulp.task('watch', function () {
  gulp.watch(sassWatchFiles, gulp.series('sass'));
  gulp.watch(jsFiles, gulp.series('scripts'));
});

// Default task
gulp.task('default', gulp.series('sass', 'scripts', 'copy-bootstrap-fonts', 'watch'));
