---
id: typographie
title: Typographie
---

With minstyle.io, many major HTML elements have been designated. Like paragraphs, titles, lists, blockquotes, and more.

___

## Heading

```html live hide-source
<h1 style="margin:0 0 1rem 0; font-size: 35px; font-weight: 500;">Title h1 (35px)</h1>
<h2 style="margin:0 0 1rem 0; font-size: 32px; font-weight: 500;">Title h2 (32px)</h2>
<h3 style="margin:0 0 1rem 0; font-size: 29px; font-weight: 500;">Title h3 (29px)</h3>
<h4 style="margin:0 0 1rem 0; font-size: 26px; font-weight: 500;">Title h4 (26px)</h4>
<h5 style="margin:0 0 1rem 0; font-size: 22px; font-weight: 500;">Title h5 (22px)</h5>
<h6 style="margin:0 0 1rem 0; font-size: 19px; font-weight: 500;">Title h6 (19px)</h6>
```

```html
<h1>Title h1 (35px)</h1>
<h2>Title h2 (32px)</h2>
<h3>Title h3 (29px)</h3>
<h4>Title h4 (26px)</h4>
<h5>Title h5 (22px)</h5>
<h6>Title h6 (19px)</h6>
```
___

## Paragraphs

```html live hide-source
<p>
    Lorem ipsum dolor sit amet, <a href="#" style="color: #219ced; font-weight:normal;">consectetur adipisicing</a> elit. Pariatur mollitia, rem neque aperiam facere quasi reiciendis odit assumenda tempore eligendi impedit atque maiores iure eum quia doloribus ipsum odio quae!
</p>
```

```html
<p>
    Lorem ipsum dolor sit amet, <a href="#">consectetur adipisicing</a> elit. Pariatur mollitia, rem neque aperiam facere quasi reiciendis odit assumenda tempore eligendi impedit atque maiores iure eum quia doloribus ipsum odio quae!
</p>
```
___

## Text utilities

**Text colors**.

```html live
<p>
	Lorem ipsum dolor sit amet <span class="ms-text-info">ms-text-info</span> elit. Quibusdam aut vero eum, <span class="ms-text-success">ms-text-success</span> spa alias <span class="ms-text-black" style="background-color: gray">ms-text-black</span> accusamus <span class="ms-text-danger">ms-text-danger</span> officiis eligendi totam <span class="ms-text-white" style="background-color: black">ms-text-white</span>ipsa ratione deserunt <span class="ms-text-warning">ms-text-warning</span>, sit itaque numquam similique, cupiditate vitae <span class="ms-text-gray">ms-text-gray</span>.
</p>
```

**Text alignements**.

```html live hide-source
<p class="ms-text-left">Lorem ipsum dolor - ms-text-left</p>
<p class="ms-text-center">Lorem ipsum dolor - ms-text-center</p>
<p class="ms-text-right">Lorem ipsum dolor - ms-text-right</p>
<p class="ms-text-justify">Lorem ipsum dolor - ms-text-justify</p>
```

```html
<p class="ms-text-left">Lorem ipsum dolor - ms-text-left</p>
<p class="ms-text-center">Lorem ipsum dolor - ms-text-center</p>
<p class="ms-text-right">Lorem ipsum dolor - ms-text-right</p>
<p class="ms-text-right">Lorem ipsum dolor - ms-text-justify</p>
```

**Text semantic**.

```html live hide-source
<table class="ms-table">
  <tr><th>Rendering</th><th>HTML Tag</th></tr>
  <tr><td><code>code</code></td><td>&lt;code&gt;</td></tr>
  <tr><td><mark>Mark</mark></td><td>&lt;mark&gt;</td></tr>
  <tr><td><kbd>terminal</kbd></td><td>&lt;kbd&gt;</td></tr>
  <tr><td><del>delete</del></td><td>&lt;del&gt;</td></tr>
  <tr><td><s>delete</s></td><td>&lt;s&gt;</td></tr>
  <tr><td><ins>underline</ins></td><td>&lt;ins&gt;</td></tr>
  <tr><td><u>underline</u></td><td>&lt;u&gt;</td></tr>
  <tr><td><small>small text</small></td><td>&lt;small&gt;</td></tr>
  <tr><td><b>bold text</b></td><td>&lt;b&gt;</td></tr>
  <tr><td><strong>bold text</strong></td><td>&lt;strong&gt;</td></tr>
  <tr><td><cite>bold text</cite></td><td>&lt;cite&gt;</td></tr>
  <tr><td>text <sup>sup</sup></td><td>&lt;sup&gt;</td></tr>
  <tr><td>text <sub>sub</sub></td><td>&lt;sub&gt;</td></tr>
</table>
```

___

## Lists

**Default list:**

```html live hide-source
<ul>
  <li>Item</li>
  <li>Item
    <ul>
      <li>Sub item</li>
      <li>Sub item</li>
    </ul>
  </li>
  <li>Item</li>
</ul><br/>
```

**Summary:**

```html live hide-source
<ol>
    <li>Item</li>
    <li>Item
        <ol>
            <li>Sub item</li>
            <li>Sub item</li>
        </ol>
    </li>
    <li>Item</li>
</ol><br/>
```

**List descrition:**

```html live hide-source
<dl>
  <dt>List descrition</dt>
  <dd>descrition...</dd>
</dl>
```

```html
<ul>
  <li>Item</li>
  <li>Item
    <ul>
      <li>Sub item</li>
      <li>Sub item</li>
    </ul>
  </li>
  <li>Item</li>
</ul>

<ol>
    <li>Item</li>
    <li>Item
        <ol>
            <li>Sub item</li>
            <li>Sub item</li>
        </ol>
    </li>
    <li>Item</li>
</ol>

<dl>
  <dt>List descrition</dt>
  <dd>descrition</dd>
</dl>
```

___

## Blockquote

```html live hide-source
<blockquote class="ms-blockquote" style="border-color: #e1e1e1;">
  <p style="margin: 0 0 0.5rem 0;">Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
</blockquote>

<blockquote class="ms-blockquote ms-info">
  <p style="margin: 0 0 0.5rem 0;">Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
  <i>Jhon Doe</i>
</blockquote>

<blockquote class="ms-blockquote ms-success">
  <p style="margin: 0 0 0.5rem 0;">Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
  <i>Jhon Doe</i>
</blockquote>

<blockquote class="ms-blockquote ms-warning">
  <p style="margin: 0 0 0.5rem 0;">Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
  <i>Jhon Doe</i>
</blockquote>

<blockquote class="ms-blockquote ms-error">
  <p style="margin: 0 0 0.5rem 0;">Lorem ipsum dolor sit amet, consectetur <a href="">adipisicing</a> elit...</p>
</blockquote>
```

```html
<blockquote class="ms-blockquote">
  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
</blockquote>

<blockquote class="ms-blockquote ms-info">
  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
  <i>Jhon Doe</i>
</blockquote>

<blockquote class="ms-blockquote ms-success">
  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
  <i>Jhon Doe</i>
</blockquote>

<blockquote class="ms-blockquote ms-warning">
  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
  <i>Jhon Doe</i>
</blockquote>

<blockquote class="ms-blockquote ms-error">
  <p style="margin: 0 0 0.5rem 0;">Lorem ipsum dolor sit amet, consectetur <a href="">adipisicing</a> elit...</p>
</blockquote>
```

___

## Thematic break

```html live
<hr>
```