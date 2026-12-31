from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
 p=b.new_page();p.set_default_timeout(10000);p.on('pageerror',lambda e:print('ERROR',e));p.goto('http://127.0.0.1:8181/')
 p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
 def app(name):
  p.reload();p.locator('.grid .card button:first-child').filter(has_text=name).first.click()
  p.locator('dialog .studio :is(footer,input)').first.wait_for()
 def save_and_reopen(title):
  p.get_by_label('Project name').fill(title)
  p.get_by_text('Save project',exact=True).click()
  p.get_by_text('Saved a version',exact=False).wait_for()
  app_file(title)
 def app_file(title):
  p.reload()
  p.locator('.grid .card button:first-child').filter(has_text='File Explorer').click()
  p.locator('.file').filter(has_text=title+'.odesk').first.get_by_text('Open project').click()
  p.get_by_label('Project name').wait_for()
  assert p.get_by_label('Project name').input_value()==title
 app('Writer')
 paper=p.locator('.paper')
 paper.fill('OpenDesk project')
 paper.press('Control+a')
 p.get_by_text('Heading 1',exact=True).click()
 save_and_reopen('Heading')
 assert paper.locator('h1').inner_text()=='OpenDesk project'
 print('writer heading restored')
 app('Sheets')
 p.get_by_label('Import CSV').set_input_files({'name':'test.csv','mimeType':'text/csv','buffer':b'2,4\n6,8'})
 p.get_by_text('Imported test.csv').wait_for()
 for i,fn in enumerate(['SUM','MIN','MAX','AVERAGE','COUNT']):
  p.get_by_label('C'+str(i+1),exact=True).fill('='+fn+'(A1:B2)')
 save_and_reopen('Totals')
 assert [p.get_by_label('C'+str(i+1),exact=True).input_value() for i in range(5)]==['20','2','8','5','4']
 p.get_by_label('A1',exact=True).fill('10')
 assert p.get_by_label('C1',exact=True).input_value()=='28'
 print('CSV and editable formulas restored')
 app('Paint Studio')
 canvas=p.locator('canvas')
 canvas.scroll_into_view_if_needed()
 c=canvas.bounding_box()
 p.mouse.move(c['x']+40,c['y']+40);p.mouse.down();p.mouse.move(c['x']+150,c['y']+80,steps=5);p.mouse.up()
 p.get_by_label('Layer opacity').press('ArrowLeft')
 before=canvas.evaluate("canvas => canvas.toDataURL()")
 p.context.set_offline(True)
 save_and_reopen('Drawing')
 assert p.get_by_label('Layer opacity').input_value()=='99'
 assert before==canvas.evaluate("canvas => canvas.toDataURL()")
 p.get_by_label('Visible',exact=True).uncheck()
 assert before!=canvas.evaluate("canvas => canvas.toDataURL()")
 print('offline layers and visibility restored')
 p.reload()
 p.locator('.grid .card button:first-child').filter(has_text='File Explorer').click()
 explorer=p.get_by_role('dialog',name='File Explorer')
 row=explorer.locator('.file').filter(has_text='Heading.odesk')
 with p.expect_download() as downloaded:
  row.get_by_text('Download',exact=True).click()
 row.get_by_text('Move to bin').click()
 row.wait_for(state='detached')
 explorer.get_by_label('Import files').set_input_files({
  'name':'Heading.odesk','mimeType':'application/json','buffer':downloaded.value.path().read_bytes()
 })
 row.get_by_text('Open project').click()
 assert paper.locator('h1').inner_text()=='OpenDesk project'
 print('offline backup import restored')
