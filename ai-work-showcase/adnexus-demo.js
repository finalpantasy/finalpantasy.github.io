(() => {
  const demo = document.querySelector('[data-adnexus-demo]');
  if (!demo) return;
  const picker = demo.querySelector('.demo-picker');
  const panels = [...demo.querySelectorAll('[data-panel]')];
  const choices = [...picker.querySelectorAll('[data-workflow]')];
  const announcement = demo.querySelector('[data-announcement]');
  const announce = (message) => { announcement.textContent = message; };
  const select = (name, report = true) => {
    choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice.dataset.workflow === name)));
    panels.forEach(panel => { panel.hidden = panel.dataset.panel !== name; });
    if (report) announce('Showing ' + choices.find(choice => choice.dataset.workflow === name).textContent + '.');
  };
  choices.forEach(choice => choice.addEventListener('click', () => select(choice.dataset.workflow)));
  panels.forEach(panel => {
    const button = panel.querySelector('[data-next]');
    const result = panel.querySelector('[data-result]');
    const approve = panel.querySelector('[data-approve]');
    const receipt = panel.querySelector('[data-receipt]');
    result.hidden = true;
    button.hidden = false;
    result.id = 'demo-result-' + panel.dataset.panel;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', result.id);
    button.addEventListener('click', () => {
      const show = result.hidden;
      result.hidden = !show;
      button.setAttribute('aria-expanded', String(show));
      button.textContent = show ? button.dataset.close : button.dataset.open;
      if (approve) {
        approve.hidden = !show;
        approve.disabled = false;
        receipt.hidden = true;
      }
      if (show) announce(result.querySelector('strong').textContent);
    });
    if (approve) approve.addEventListener('click', () => {
      receipt.hidden = false;
      announce(receipt.querySelector('strong').textContent);
      receipt.setAttribute('tabindex', '-1');
      receipt.focus();
      approve.disabled = true;
    });
  });
  picker.hidden = false;
  select('audit', false);
})();
